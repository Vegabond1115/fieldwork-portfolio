# Program Ledger

Open index.html to reconcile the two sample tables. The six source rows become four participant/event pairs for three people. A check-in without a registration remains visible as a walk-in. A registration without a check-in remains visible as a no-show in the sample report.

Paste two tab-separated tables with the sample headers. Identity uses a trimmed, lowercased email and session name. A repeat within one source increments the duplicate counter. A match across sources merges complementary attendance flags. Changed input invalidates the old report until reconciliation succeeds.

Export the merged rows as quoted CSV. Input is processed in browser memory. The example models one event per distinct session name. Recurring events would need a session ID or date in the key.
