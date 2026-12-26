# State Security Archive

An independent, source-led historical archive about Soviet state-security institutions, the KGB, its predecessors and post-Soviet successors. The site uses a static HTML/CSS/JavaScript architecture and is designed for GitHub Pages.

## Collections

- Institutional history and succession: `agencies.html`
- Historical map and archival-source index: `maps.html`
- People, leadership, documented cases and repression
- Chronology, reading room and research-source catalogue
- Local, read-only Soviet-era terminal simulation (open from the main navigation)

## Technical notes

- No backend or account system is required.
- `archive-data.js` and `archive-expansion.js` hold structured records; `script.js` provides navigation and global search.
- `terminal.js` and `terminal.css` implement a browser-only command emulator. It does not execute shell commands, access the visitor's computer or connect to a real intelligence system.
- The terminal is inspired by the visual language of Soviet SM computer-family systems; it is not represented as a universal KGB operating system.
- Maps are linked to archival catalogues. The project does not fabricate intelligence-network maps or claim a complete public directory of KGB stations. Check each repository record for image rights before reuse.

## Historical and editorial standard

Institutional ancestry, administrative continuity and functional succession are distinguished. The NKVD-era Great Terror is not attributed to the KGB founded in 1954. SMERSH is treated as a wartime military counterintelligence organization, and the GRU as a separate military intelligence service.

## Sources

The site links to the Library of Congress, Wilson Center Digital Archive, National Security Archive, Hoover Institution, Churchill Archives Centre, US National Archives, FBI historical case files and other research collections. Individual articles link to relevant references.

## Deployment

The repository is published as a static GitHub Pages site. No build step is required.
