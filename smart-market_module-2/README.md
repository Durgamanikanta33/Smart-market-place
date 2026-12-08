# MarketLens — Smart Marketplace Search & Real-Time Analytics

A responsive, browser-based project dashboard for **Session 01: Computational Models and Project Baseline**.

## Run the project
1. Extract the ZIP file.
2. Open the `smart-marketplace-search` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code **Live Server** extension and choose **Open with Live Server**.
4. Use the left navigation to explore the pages.

No backend, package installation, or API key is required. The project uses a fixed local demo dataset and runs fully in the browser.

## Pages
- **Overview:** project objective, starter problem, session learning path and snapshot.
- **Product catalogue:** searchable 20-record product fixture.
- **Search lab:** exact linear scan for category, price and stock; shows matching IDs, record checks, simulated block reads and an independent correctness-oracle result.
- **Real-time analytics:** category distribution, stock health, average price and recent experiment activity.
- **Cost models:** RAM operation count, external-memory block transfers, cache-locality concept, and PRAM/work–span estimates for 20, 200 and 2,000 records.
- **Reproducibility:** L01_T01 evidence checklist, individual explanation area and JSON report export.

## Session 01 algorithm and assumptions
The baseline query is: **find all in-stock laptops priced below a maximum price**.

For a catalogue of `n` records:
- RAM model: full scan performs `n` record checks, so work is `O(n)`.
- External-memory simulation: with `B` records per block, a full sequential scan reads `ceil(n / B)` blocks.
- Parallel work–span illustration: with `P` ideal workers and balanced partitioning, work is `W = n` and ideal span is approximately `ceil(n / P)`. This omits communication, scheduling and contention.
- Cache-oblivious analysis is discussed conceptually; the simple simulator does not claim to implement a cache-oblivious search algorithm.

**Important:** the displayed elapsed time is a local browser measurement and is not a reliable hardware benchmark. The block count and parallel span are model-based estimates, not physical disk or multicore measurements.

## Files
- `index.html` — page structure
- `styles.css` — responsive dashboard design
- `app.js` — dataset, search algorithm, oracle, analytics and cost estimates


## Module 02 — Advanced Data Structures (additive extension)

The Module 01 pages and baseline linear-search experiment are retained. A new **Advanced structures** page adds Module 02 content to the same Smart Marketplace project.

### Interactive Module 02 features
- **Range-query workbench:** select segment tree/lazy propagation, Fenwick/BIT, square-root decomposition or Mo's offline-query model; run inclusive range sums and range additions on the product-price array.
- **Persistent-version demonstration:** save snapshots of the price array to represent immutable historical versions and the path-copying idea.
- **Full-text search demonstration:** build a suffix-array ordering and LCP values for the joined product-name text, then find product names containing a query substring.

### Module 02 concept coverage
Segment trees with lazy propagation; Fenwick trees; persistent structures (copy-on-write, fat-node and path-copying); suffix arrays with LCP and DC3 construction; suffix automata; heavy-light decomposition; link-cut trees; square-root decomposition; Mo's algorithm and offline query processing.

The concept cards connect these structures to marketplace range totals, price history, product-name search, category hierarchies, supplier relationships and batch sales analytics.

### Implementation boundaries
The range workbench is an educational simulator over the 20 sample prices. The segment-tree, Fenwick and square-root choices show the operation semantics and complexity; it does not claim to be a production-grade implementation of each underlying tree. The suffix-array demo constructs suffix ordering by a straightforward JavaScript sort (not DC3); LCP values are computed for demonstration. DC3, suffix automata, HLD and link-cut trees are included as concept explanations and application mappings rather than production implementations. Mo's algorithm is covered as an offline-query technique and complexity model; the demo does not execute a full Mo query scheduler.

### Run
As before, extract the ZIP and open `smart-marketplace-search/index.html` in a browser or through VS Code Live Server. No package installation or backend is required.
