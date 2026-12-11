# MarketLens — Smart Marketplace Search & Real-Time Analytics

This project is a browser-based educational marketplace analytics dashboard. Open `index.html` in a modern browser; no server or package installation is required.

## Modules
- **Module 01:** Product catalogue, exact linear search, RAM/external-memory/PRAM cost models, analytics and experiment export.
- **Module 02:** Range-query/update workbench, Fenwick/square-root/segment-tree concepts, persistent snapshots and suffix-array/LCP product-name search.
- **Module 03:** Probabilistic Data Structures Lab with an editable synthetic Indian marketplace event stream:
  - Counting Bloom membership screening, a scalable layered Bloom filter and a compact Cuckoo fingerprint filter (including insertion-failure tracking).
  - HyperLogLog cardinality estimate with small-range correction.
  - Count-Min sketch frequency estimates.
  - Simplified t-digest-style centroid compression for p50/p95/p99.
  - MinHash Jaccard estimate and banded LSH candidate ranking.
  - SimHash fingerprints and Hamming-distance near-duplicate ranking.
  - Misra–Gries and Space-Saving top-k summaries.
  - Error-budget guide and ad-tech / commerce / streaming applications relevant to Indian marketplace analytics.

## Important interpretation
All Module 03 input data is synthetic and processed locally in the browser. Estimates are approximate and are intended for learning and analytics. The t-digest implementation is a simplified educational centroid compressor, not a production t-digest library. The MinHash panel directly ranks the catalogue using MinHash signatures; LSH banding is explained as the scalable candidate-generation approach rather than presented as a full production index. Cuckoo and scalable Bloom variants are described in the concept map; the interactive membership implementation is a counting Bloom filter. Do not use approximate summaries as the source of truth for payments, refunds, inventory commitments or compliance. Use exact records for those operations.

## Files
- `index.html` — dashboard layout
- `styles.css` — responsive interface styling
- `app.js` — Module 01, 02 and 03 implementations
