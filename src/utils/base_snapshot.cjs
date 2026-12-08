'use strict';
const { PUBLISHED_LANGUAGE_CODES, sourceLanguage, gameLanguageCode } = require('./language.cjs');
const wikiSourceFolders = ['characters', 'talents', 'constellations', 'stories', 'voiceovers', 'weapons',
    'artifacts', 'materials', 'foods', 'enemies', 'animals', 'geographies', 'dungeons', 'maplayers', 'maps', 'books',
    'regionintros', 'documents', 'chapters', 'tasks', 'questitems', 'npcs', 'interactions', 'hyperlinks', 'serenitea', 'tcg',
    'miliastra', 'misc', 'tasksubtitles', 'outfits', 'weaponskins', 'windgliders'];
// The resource planner and the Wiki exporters must interpret a pin identically.
async function openBaseSnapshot(config, folders, {snapshotOnly = false, cacheRoot = config.cache.exports, locales = PUBLISHED_LANGUAGE_CODES} = {}) {
    const db = require('@inteyvat-wiki/genshin-db');
    if (config.query.backend !== 'snapshot') throw new Error('A source-only base snapshot is required');
    const {snapshot: snapshotId, prepare} = config.query;
    const indexCacheRoot = config.cache.indexes;
    const snapshot = prepare && !snapshotId && !snapshotOnly
        ? await db.prepare({sourceRoot: config.source.root, cacheRoot, indexCacheRoot, folders,
            languages: locales.map(gameLanguageCode), historyRefs: config.source.historyRefs, versions: config.source.versions,
            versionOverrides: config.source.versionOverrides, log: message => console.error(message)})
        : db.openSnapshot({cacheRoot: config.cache.exports, indexCacheRoot, snapshotId});
    if (snapshot.manifest().plan.dataset !== 'source-tables-v1')
        throw new Error('Expected a source-only base snapshot. Rebuild the snapshot before assembling Wiki resources.');
    const catalog = snapshot.catalog();
    const languages = locales.map(sourceLanguage);
    const missing = folders.flatMap(folder => (folder === 'interactions' ? ['Shared'] : languages)
        .filter(language => !catalog.some(row => row.folder === folder && row.language === language && row.count > 0))
        .map(language => language + '/' + folder));
    if (missing.length) throw new Error('Incomplete Wiki snapshot: ' + missing.join(', ') + '. Prepare the requested source folders first.');
    return snapshot;
}
module.exports = {openBaseSnapshot, wikiSourceFolders};
