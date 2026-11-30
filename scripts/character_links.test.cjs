const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

test('character link descriptions include terms used only by constellations', () => {
    const term = id => ({ id, title: `Term ${id}`, descriptionRaw: `Description ${id}` });
    const source = fs.readFileSync(path.join(__dirname, '../src/character.ts'), 'utf8');
    const code = ts.transpileModule(source, { compilerOptions: {
        target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true,
    } }).outputText;
    const parameterModule = { exports: {} };
    new Function('exports', ts.transpileModule(fs.readFileSync(path.join(__dirname, '../src/utils/character_text.ts'), 'utf8'),
        { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText)(parameterModule.exports);
    const dependencies = {
        '~/utils/character_text': parameterModule.exports,
        '~/utils/page': {}, '~/data/characters': [], '~/utils/i18n': { t: key => key },
        '~/utils/convert_raw': { ConvertRaw: { get_images_url: () => '', get_character_element: () => 'pyro',
            get_weapon_type: () => 'sword', is_precent_stat_type: () => false } },
        '~/utils/data': {
            get_hyperlinks: () => ({ hyperlinks: [term(10), term(20), term(30)] }),
            CharacterData: {
                get_character: () => ({ name: 'Fixture', images: {}, stats: () => ({ hp: 1, attack: 1, defense: 1, specialized: 0 }) }),
                get_talents: () => ({ images: {}, combat1: { id: 1, name: 'Skill', descriptionRaw: '{LINK#N10}Skill term{/LINK} {PARAM#P21|1S1:I}' },
                    combatsp: {id: 2, name: '', descriptionRaw: '', attributes: {labels: [], parameters: {}}},
                    passive1: { id: 21, name: 'Talent', descriptionRaw: '', parameters: {param1: 40000} } }),
                get_constellations: () => ({ images: {}, ...Object.fromEntries(Array.from({ length: 6 }, (_, i) => [
                    `c${i + 1}`, { id: i + 1, name: 'Constellation', descriptionRaw: i === 5 ? '{LINK#N20}Constellation term{/LINK} {LINK#N10}Shared term{/LINK}' : '' },
                ])) }),
                get_stories: () => ({ stories: [] }),
                get_voiceovers: () => ({ friendLines: [{title: 'Birthday', description: 'Hello', hasUnlockConditions: true,
                    unlockConditions: [{type: 'birthday'}, {unlockText: ''}, {unlockText: 'Visible condition'}]}], actionLines: [] }),
            },
        },
    };
    const module = { exports: {} };
    new Function('require', 'module', 'exports', code)(name => {
        assert(Object.hasOwn(dependencies, name), `Unexpected dependency: ${name}`);
        return dependencies[name];
    }, module, module.exports);
    const result = module.exports.get_character('fixture', 'en');
    assert.deepEqual(result.link_description.map(item => item.id), [10, 20]);
    assert.equal(result.skills[0].description, '{LINK#N10}Skill term{/LINK} 40000');
    assert.equal(result.skills.length, 1, 'source-only skills without localized text do not produce empty cards');
    assert.deepEqual(result.voiceovers[0].tips, ['Visible condition']);
});
