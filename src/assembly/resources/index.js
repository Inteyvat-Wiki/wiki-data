// Lazy public namespaces: importing this API never reads resource/game inputs.
const modules = {
    worldAreas: './world-areas', mapAreaConfigs: './map-area-configs',
    mapIcons: './map-icons', mapAtlas: './map-atlas', maps: './maps', mapCrossScenes: './map-cross-scenes',
    mapEntries: './map-entries', mapBase: './map-base', mapFog: './map-fog',
    mapLimitOutlines: './map-limit-outlines', mapEffects: './map-effects',
    levelTags: './level-tag-groups', miliastra: './miliastra',
    profileFrames: './profile-frames', tcgPortraits: './prepare-tcg-portraits',
    graeaeImages: './prepare-graeae-images', images: './extract-miliastra-images', regionIntroImages: './region-intro-images',
    imagePaths: './image-paths',
};
for (const [name, file] of Object.entries(modules))
    Object.defineProperty(exports, name, { enumerable: true, get: () => require(file) });

// No automatic discovery plan. Each adapter delegates to the verified game
// preparer; required roots, scene IDs and raw report inputs remain explicit.
exports.supportedKinds = Object.freeze(Object.keys(modules));
exports.prepare = function prepare(kind, options = {}) {
    if (!Object.hasOwn(modules, kind))
        throw new Error(`Unsupported resource kind: ${kind}. Supported kinds: ${exports.supportedKinds.join(', ')}`);
    const output = options.output || options.destination;
    if (typeof output !== 'string' || !output.trim())
        throw new Error(`Resource preparation (${kind}) requires an explicit new output path.`);
    const result = exports[kind].prepare({ ...options, output });
    if (typeof result?.file !== 'string' || !result.file)
        throw new Error(`Resource preparation (${kind}) did not report its output`);
    return {kind, cachePath: require('node:path').resolve(result.file), result};
};
