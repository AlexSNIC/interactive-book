# Interactive Euclid Proof Explorer

An intentionally partial first iteration of an Euclid's Elements Book I prototype.
It includes a searchable master view, a dependency-style proposition list, and an
interactive four-step diagram for Proposition I.1.

## Run

No installation or packages are required.

1. Open `index.html` in a modern browser.
2. Select propositions in the left panel.
3. Use **Previous**, **Next step**, or **Restart** to explore I.1.

If your browser blocks local script files in this environment, serve the folder with
any simple static server (for example, `python -m http.server`) and visit
`http://localhost:8000`.

## Architecture

The prototype uses a three-layer, object-oriented structure:

- **Domain:** `js/domain/proof.js` contains `Proof` and `ProofStep` domain classes.
- **Data:** `js/data/proof-repository.js` owns proposition records and repository access.
- **Application:** `js/application/proof-service.js` coordinates repository operations and
  application rules.
- **Presentation:** `js/presentation/proof-explorer.js` contains the `ProofExplorer`
  UI controller and DOM rendering. It does not access raw proposition data directly.