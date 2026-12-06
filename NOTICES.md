# Attribution and licensing notes

## Project code

wiki-data is maintained by Inteyvat-Wiki. Project-authored code is provided under the [MIT License](LICENSE). Preserve existing copyright notices; Git history records individual contributions. Third-party code and assets retain their own applicable terms.

## Data pipeline attribution

Data queries use the Inteyvat-Wiki derivative of [theBowja/genshin-db](https://github.com/theBowja/genshin-db), with upstream extraction derived from [theBowja/GenshinData-scripts](https://github.com/theBowja/GenshinData-scripts). These are separate projects, not code wholly authored by wiki-data's maintainers. Their original authorship, license notices and unresolved licensing checks remain applicable; see each project's LICENSE, where present, and NOTICES.md. AnimeStudio is an external extraction tool and is not licensed by this repository.

## Game content and external material

Genshin Impact / 原神 is a game by miHoYo / HoYoverse. Game text, images, audio, Lua, other assets, names and trademarks remain subject to their respective rights holders' rights. Extraction, conversion, hosting or display does not transfer ownership or grant permission to redistribute that content. The code's MIT license does not independently relicense game content in generated data, caches or website resources. External datasets and community-authored material must retain their applicable source and license information.

This is an unofficial community project, not affiliated with or endorsed by the game rights holders.

The menu icons in `assets/images/menu/` are based on UI sprites extracted from the Genshin Impact 7.2 client with AnimeStudio. The PNGs retain their original sprite names, dimensions and transparency; the glyphs have been recolored for display. These images are game content, not MIT-licensed project artwork.

Region-introduction backgrounds are extracted from client assets or provided by resource-tools as documented historical exceptions. The [source notes](src/assembly/resources/region-intro-images/PROVENANCE.md) identify the editions and original sources. No region-introduction PNGs are stored in this source tree; the artwork is not covered by the code license.

## Dependencies and maintenance

Dependencies retain their own licenses. Before distributing bundles, copied code, fonts, icons or binaries, verify their applicable licenses and include required notices. A dependency lockfile alone is not a license notice. Record new copied or adapted components with their source, revision, affected paths and license; include the actual license text where required.
