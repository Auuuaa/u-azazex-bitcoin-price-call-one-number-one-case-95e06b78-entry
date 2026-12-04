import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Bitcoin Price Call: one specific BTC/USD forecast for 21:00 WIB, Dec 5 2026.
// Research (4 Dec 2026, ~03:45 UTC): BTC ~$52,500, down ~11% in 24h after a
// quantum-fear selloff to a 28-month low near $51,000 (intraday low $50,923),
// with $2.64B liquidations and Fear & Greed at 6 (Extreme Fear). The low
// held and price bounced, so the call is a modest oversold bounce toward
// nearby resistance over the next ~33 hours, not a new low.
// Deterministic: the forecast is a fixed string, no randomness or clock.
const FORECAST =
  "BTC/USD $54,800 at 21:00 WIB, Dec 5. After the 11% quantum-fear crash " +
  "to a 28-month low, buyers defended that low and short covering is " +
  "lifting an oversold bounce toward nearby resistance. A fresh break " +
  "below the low invalidates the call.";

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORECAST, "utf8");
