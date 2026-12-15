# Gas Signatures

Open index.html and select a held-out board. Compare raw nearest-centroid classification with a version that subtracts a known per-channel thermal coefficient before training and inference.

A seeded generator produces six boards, three exposure labels and 30 observations per board and label. Board offsets, temperature and noise perturb each response. Centroids are fitted only on the other five boards. Each confusion-matrix row sums to 30.

The correction coefficients come from the synthetic generator. On physical hardware they would require separate calibration. The accuracy values measure performance in this simulation.
