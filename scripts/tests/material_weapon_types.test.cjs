const test = require('node:test');
const assert = require('node:assert/strict');
const { get_material } = require('../../src/material.ts');
const { get_weapon } = require('../../src/weapon.ts');
const { WeaponData } = require('../../src/utils/data.ts');

test('rejects unknown catalogue and rarity keys before creating partial exports', t => {
    assert.throws(() => get_material('fixture', 'en', 'new_category'), /Unknown material catalogue type: new_category/);
    const lookup = t.mock.method(WeaponData, 'get_weapon');
    for (const rarity of [6, '5', undefined]) {
        lookup.mock.mockImplementation(() => ({rarity}));
        assert.throws(() => get_weapon('fixture', 'en'), /Unsupported weapon rarity/);
    }
});
