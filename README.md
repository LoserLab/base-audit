# base-audit

> *Archived. This tool is no longer maintained, and the chain or packages it checks may have changed since its last update. Kept here for reference.*

<p align="center">
  <img src="social/card.png" alt="base-audit" width="100%">
</p>

Solidity contract and dependency scanner for Base (OP Stack L2). Catches EVM differences, deprecated packages, and ecosystem-specific issues that standard tools miss.

Zero network requests. Built-in rules. Instant results.

## Install

```bash
npx base-audit
```

Or install globally:

```bash
npm install -g base-audit
base-audit
```

## What it catches

Base runs on the OP Stack, which has meaningful differences from Ethereum mainnet. Block properties behave differently, gas accounting includes an L1 data fee component, and block times are 2 seconds instead of 12. The OP Stack ecosystem also has a graveyard of deprecated packages that will silently break your project. `base-audit` scans your contracts and project config to catch these issues before you deploy.

Key differences from standard EVM:
- **Sequencer-controlled values**: block.coinbase, prevrandao, and block.difficulty are all known to the Sequencer before block production.
- **L1 data fees**: Every transaction pays an L1 data fee on top of L2 execution gas. gasleft() and eth_estimateGas do not account for this.
- **2-second block times**: Hardcoded block counts assuming 12-second blocks will resolve to ~1/6 the expected duration.
- **Address aliasing**: L1-to-L2 deposit transactions alias tx.origin, breaking hardcoded address checks.
- **Deprecated ecosystem packages**: @eth-optimism/sdk, coinbase-node, and many others are officially deprecated.

### Full Registry

| ID | Severity | Pattern | Issue | Fix |
|---|---|---|---|---|
| SOL001 | HIGH | `block.coinbase` | Returns Sequencer fee wallet, not a validator | Do not rely on for validator ID or randomness |
| SOL002 | HIGH | `prevrandao` | L1 value, known to Sequencer in advance | Use VRF oracle or commitment scheme |
| SOL003 | HIGH | `block.difficulty` | Returns L1 prevrandao on Base | Use VRF oracle or commitment scheme |
| SOL004 | HIGH | `BLOBBASEFEE` | Always returns 1 on Base | Do not use for pricing or decision logic |
| SOL005 | HIGH | `tx.origin` | Aliased for L1-to-L2 deposit transactions | Account for address aliasing; use msg.sender |
| SOL006 | MODERATE | `selfdestruct()` | Only sends ETH post-Cancun, does not destroy contract | Use paused/disabled pattern |
| SOL007 | MODERATE | `7200`/`50400`/`216000` | Hardcoded block count assumes 12s blocks | Use block.timestamp or adjust for 2s blocks |
| SOL008 | MODERATE | `gasleft()` | Does not reflect L1 data fee component | Query GasPriceOracle for L1 fee estimation |
| SOL009 | MODERATE | `estimateGas` | Does not include L1 data fee | Use GasPriceOracle.getL1Fee() or viem OP Stack |
| SOL010 | INFO | `pragma solidity` | Verify EVM version compatibility | Set evmVersion to cancun or later |
| DEP001 | HIGH | `@eth-optimism/sdk` | Officially deprecated | Migrate to viem with OP Stack support |
| DEP002 | HIGH | `@eth-optimism/contracts` | Deprecated, last published 3+ years ago | Use @eth-optimism/contracts-ts or monorepo |
| DEP003 | HIGH | `@eth-optimism/core-utils` | Abandoned, not updated in 2+ years | Use viem utilities |
| DEP004 | HIGH | `@eth-optimism/hardhat-ovm` | Pre-Bedrock, completely non-functional | Use standard Hardhat with OP Stack RPC |
| DEP005 | HIGH | `coinbase-node` | Deprecated by Coinbase | Migrate to @coinbase/cdp-sdk |
| DEP006 | HIGH | `coinbase-pro-node` | Non-functional (API discontinued) | Use Advanced Trade API |
| DEP007 | HIGH | `@coinbase/cbpay-js` | Coinbase Pay was sunset | Use @coinbase/onchainkit |
| DEP008 | MODERATE | `@eth-optimism/smock` | Deprecated | Migrate to @defi-wonderland/smock |
| DEP009 | MODERATE | `@eth-optimism/fee-estimation` | Superseded by viem | Use viem publicActionsL2() |
| DEP010 | MODERATE | `@eth-optimism/contracts-periphery` | Abandoned | Use Optimism monorepo or viem |
| DEP011 | MODERATE | `ethers` v5 | End-of-life, incompatible with modern OP Stack tooling | Migrate to ethers v6 or viem |
| DEP012 | INFO | `@coinbase/wallet-sdk` v3 | Superseded by v4 with Smart Wallet support | Upgrade to v4+ |

## Usage

```bash
# Scan current directory
npx base-audit

# Scan specific project
npx base-audit ./my-project

# JSON output (for CI/CD)
npx base-audit --json

# Only show critical and high severity
npx base-audit --severity high
```

## Example Output

```
base-audit v0.1.0

Scanning project... Found 4 files (2 .sol, 2 config)

  HIGH      contracts/Bridge.sol:28
            block.coinbase returns the Sequencer fee wallet on Base
            Fix: Do not rely on block.coinbase for validator identification or randomness.

  HIGH      contracts/Bridge.sol:35
            tx.origin is aliased for L1-to-L2 deposit transactions
            Fix: Account for address aliasing in cross-chain messaging. Use msg.sender where possible.

  HIGH      package.json:4
            @eth-optimism/sdk is deprecated
            Fix: Migrate to viem with built-in OP Stack support: import { publicActionsL2 } from 'viem/op-stack'

  MODERATE  contracts/Utils.sol:12
            gasleft() does not reflect the L1 data fee component
            Fix: Query the GasPriceOracle at 0x420000000000000000000000000000000000000F for L1 fee estimation.

4 issues found (3 high, 1 moderate)
```

## Exit Codes

| Code | Meaning |
|---|---|
| 0 | No issues found |
| 1 | High or moderate issues found |
| 2 | Critical issues found |

Use exit codes in CI pipelines to block deploys with critical incompatibilities.

## Part of the Base Developer Toolkit

| Tool | What it does |
|------|-------------|
| **base-audit** (this tool) | Catch EVM differences and deprecated dependencies in your Solidity contracts |
| [base-gas](https://github.com/LoserLab/base-gas) | Estimate gas costs on Base (L1 data fee + L2 execution) |

**Recommended workflow:** `base-audit` (check contracts) -> `base-gas` (estimate costs) -> deploy on Base.

## Author

Created by [**Heathen**](https://x.com/heathenft)

Built in [Mirra](https://mirra.app)

## License

MIT License

Copyright (c) 2026 Heathen
