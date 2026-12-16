# The Cosmos — Beauty & Rigor

A single self-contained HTML field guide to the equations, scales, 13.8-billion-year history, composition and open questions of the universe — plus a seven-chapter interactive astrophysics tutorial.

- **Field guide (live):** <https://alice-p197.github.io/the-cosmos/>
- **Tutorial (live):** <https://alice-p197.github.io/the-cosmos/tutorial/>

## Field guide (`index.html`)

- Hand-drawn canvas spiral galaxy and timeline — no libraries, no network requests
- Time, temperature and redshift integrated live from the Friedmann equation (flat ΛCDM + radiation)
- Interactive log-scale explorer from the Planck length to the observable universe
- Animated cosmic energy-budget doughnut with hover inspection
- Responsive layout and `prefers-reduced-motion` support

## Astrophysics tutorial (`tutorial/`)

Seven chapters, each with a short explanation, one interactive lab, five exercises with worked solutions and sources:

1. **Light tells the story** — blackbody radiation, Planck curve explorer, spectra and redshift
2. **How a star stands up** — hydrostatic equilibrium, virial theorem, HR diagram explorer
3. **Stellar lifecycles** — fusion, mass–lifetime relation, fate by mass
4. **Compact objects & gravitational waves** — degeneracy pressure, horizons, binary chirp lab
5. **Galaxies & dark matter** — rotation curves, dark halos, lensing and the Bullet Cluster
6. **Cosmology** — Friedmann equation, scale factor, redshift distance explorer
7. **How we actually observe** — apertures, Rayleigh criterion, telescope resolution lab, magnitudes and noise

All numerical widgets use clearly labelled simplified or illustrative models, not fabricated measurements. The tutorial is pure static HTML/CSS/JS with no build step and no external requests.

## Run locally

Open `index.html` (field guide) or `tutorial/index.html` (tutorial) in any modern browser. Everything lives in these files.

## Files

- `index.html` — the field guide (single file)
- `tutorial/` — `index.html`, `style.css`, `tutorial.js`, and chapters `01-light.html` … `07-observing.html`
- `docs/STATUS.md` — project handoff notes

## Sources

Cosmological parameters: Planck Collaboration (2020), *Planck 2018 results VI* (TT,TE,EE+lowE+lensing). CMB temperature: Fixsen (2009), COBE/FIRAS. Local H₀: Riess et al. (2022), SH0ES. Each tutorial chapter lists its own further reading.
