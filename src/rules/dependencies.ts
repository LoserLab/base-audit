import type { Rule } from "./types";

export const dependencyRules: Rule[] = [
  // ── High (Deprecated packages) ──────────────────────────
  {
    id: "DEP001",
    target: "config",
    severity: "high",
    pattern: /@eth-optimism\/sdk/,
    title: "@eth-optimism/sdk is deprecated",
    detail:
      "The Optimism SDK has been officially deprecated. It will stop receiving updates and patches.",
    fix: "Migrate to viem with built-in OP Stack support: import { publicActionsL2 } from 'viem/op-stack'",
    url: "https://docs.optimism.io/notices/sdk-deprecation",
  },
  {
    id: "DEP002",
    target: "config",
    severity: "high",
    pattern: /@eth-optimism\/contracts"?\s*:/,
    title: "@eth-optimism/contracts is deprecated",
    detail:
      "This package has been deprecated in favor of the Optimism monorepo. Last published 3+ years ago.",
    fix: "Use @eth-optimism/contracts-ts for TypeScript ABIs/addresses, or import from the Optimism monorepo directly.",
  },
  {
    id: "DEP003",
    target: "config",
    severity: "high",
    pattern: /@eth-optimism\/core-utils/,
    title: "@eth-optimism/core-utils is abandoned",
    detail:
      "This package has not been updated in over 2 years. Functionality has been merged into the Optimism monorepo.",
    fix: "Use viem utilities instead.",
  },
  {
    id: "DEP004",
    target: "config",
    severity: "high",
    pattern: /@eth-optimism\/hardhat-ovm/,
    title: "@eth-optimism/hardhat-ovm is deprecated (pre-Bedrock)",
    detail:
      "This is legacy OVM (Optimistic Virtual Machine) tooling from before the Bedrock upgrade. It is completely non-functional on modern OP Stack chains.",
    fix: "Remove and use standard Hardhat with OP Stack RPC endpoints.",
  },
  {
    id: "DEP005",
    target: "config",
    severity: "high",
    pattern: /coinbase-node/,
    title: "coinbase-node is deprecated",
    detail:
      "The coinbase-node package has been officially deprecated by Coinbase.",
    fix: "Migrate to @coinbase/cdp-sdk.",
  },
  {
    id: "DEP006",
    target: "config",
    severity: "high",
    pattern: /coinbase-pro-node/,
    title: "coinbase-pro-node is deprecated and non-functional",
    detail:
      "Coinbase Pro API was discontinued in June 2022. This package is completely non-functional.",
    fix: "Use the Advanced Trade API via @coinbase/coinbase-sdk.",
  },
  {
    id: "DEP007",
    target: "config",
    severity: "high",
    pattern: /@coinbase\/cbpay-js/,
    title: "@coinbase/cbpay-js (Coinbase Pay SDK) is defunct",
    detail:
      "Coinbase Pay was sunset. This SDK no longer works.",
    fix: "Use @coinbase/onchainkit for onramp/pay flows.",
  },

  // ── Moderate (Superseded packages) ────────────────────────
  {
    id: "DEP008",
    target: "config",
    severity: "moderate",
    pattern: /@eth-optimism\/smock/,
    title: "@eth-optimism/smock is deprecated",
    detail:
      "The Optimism mock library has been deprecated.",
    fix: "Migrate to @defi-wonderland/smock.",
  },
  {
    id: "DEP009",
    target: "config",
    severity: "moderate",
    pattern: /@eth-optimism\/fee-estimation/,
    title: "@eth-optimism/fee-estimation is superseded by viem",
    detail:
      "Fee estimation functionality is now available natively in viem's OP Stack extensions.",
    fix: "Use viem with publicActionsL2() for gas estimation. See: https://viem.sh/op-stack",
  },
  {
    id: "DEP010",
    target: "config",
    severity: "moderate",
    pattern: /@eth-optimism\/contracts-periphery/,
    title: "@eth-optimism/contracts-periphery is abandoned",
    detail:
      "This package has no new versions in over a year and has an unhealthy release cadence.",
    fix: "Remove and use the Optimism monorepo or viem for contract interactions.",
  },
  {
    id: "DEP011",
    target: "config",
    severity: "moderate",
    pattern: /"ethers":\s*"\^?5\./,
    title: "ethers v5 is end-of-life",
    detail:
      "ethers v5 has known incompatibilities with modern OP Stack tooling. The @eth-optimism/sdk has a peer dependency on ethers v5, creating conflicts with Hardhat which requires ethers v6.",
    fix: "Migrate to ethers v6 or (recommended) viem.",
  },

  // ── Info ──────────────────────────────────────────────────
  {
    id: "DEP012",
    target: "config",
    severity: "info",
    pattern: /@coinbase\/wallet-sdk":\s*"\^?3\./,
    title: "@coinbase/wallet-sdk v3 is superseded by v4",
    detail:
      "v4 introduces Smart Wallet support with breaking API changes. v3 will receive limited maintenance.",
    fix: "Upgrade to @coinbase/wallet-sdk v4+. See migration guide at docs.base.org.",
    url: "https://docs.base.org/identity/smart-wallet/sdk/v3-to-v4-changes",
  },
];
