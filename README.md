# Fieldwork · Engineering portfolio

Four interactive case studies by Wenzhuo Tang. Open **index.html** after cloning or downloading this repository. The demos run locally in a modern browser without installation, API keys or a build step.

| Project | Try it | Engineering focus |
| --- | --- | --- |
| [Gas Signatures](gas-signatures/) | Hold out a different sensor board and compare the confusion matrix | Multi-channel classification and thermal drift |
| [Sensor Bench](sensor-bench/) | Vary divider resistance and inspect the operating point | Sensor interfaces and ADC quantization |
| [Founder Atlas](founder-atlas/) | Search for pricing, save a resource and filter your collection | Resource discovery and persistent state |
| [Program Ledger](program-ledger/) | Reconcile registration and check-in exports | Schema mapping, deduplication and reporting |

## Verification

Run `node verify.cjs` with Node.js 18+ to exercise the core logic across all four demos. The projects use simulated signals and fictional records. No employer systems or participant data are included.
