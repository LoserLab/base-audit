import type { Rule } from "./types";

export const solidityRules: Rule[] = [
  // ── High ──────────────────────────────────────────────────
  {
    id: "SOL001",
    target: "solidity",
    severity: "high",
    pattern: /\bblock\.coinbase\b/,
    title: "block.coinbase returns the Sequencer fee wallet on Base",
    detail:
      "On Base (OP Stack), block.coinbase returns the Sequencer's fee wallet address, not a validator. This value is typically constant across blocks.",
    fix: "Do not rely on block.coinbase for validator identification or randomness.",
    url: "https://docs.optimism.io/chain/differences",
  },
  {
    id: "SOL002",
    target: "solidity",
    severity: "high",
    pattern: /\bprevrandao\b/,
    title: "prevrandao is the L1 value, known to the Sequencer in advance",
    detail:
      "On Base, block.prevrandao returns the L1 PREVRANDAO from the current L1 origin block. The Sequencer knows this value before L2 blocks are produced, making it unsuitable for randomness.",
    fix: "Use a VRF oracle (Chainlink VRF) or commitment scheme for randomness. Do not rely on prevrandao.",
    url: "https://docs.optimism.io/chain/differences",
  },
  {
    id: "SOL003",
    target: "solidity",
    severity: "high",
    pattern: /\bblock\.difficulty\b/,
    title: "block.difficulty returns L1 prevrandao on Base",
    detail:
      "Post-merge, block.difficulty maps to prevrandao. On Base, this is the L1 PREVRANDAO value relayed to L2, known to the Sequencer in advance.",
    fix: "Do not use block.difficulty for randomness. Use a VRF oracle or commitment scheme.",
    url: "https://docs.optimism.io/chain/differences",
  },
  {
    id: "SOL004",
    target: "solidity",
    severity: "high",
    pattern: /\bBLOBBASEFEE\b|block\.blobbasefee/i,
    title: "BLOBBASEFEE always returns 1 on Base",
    detail:
      "On OP Stack L2s, the BLOBBASEFEE opcode (0x4a) always pushes 1 onto the stack. Type 3 blob transactions are disabled on L2.",
    fix: "Do not use blob base fee for pricing or decision logic on Base.",
    url: "https://docs.optimism.io/chain/differences",
  },
  {
    id: "SOL005",
    target: "solidity",
    severity: "high",
    pattern: /tx\.origin/,
    title: "tx.origin is aliased for L1-to-L2 deposit transactions",
    detail:
      "When an L1 contract sends a deposit transaction to Base, the tx.origin address is aliased: address + 0x1111000000000000000000000000000000001111. Hardcoded tx.origin checks will fail for cross-chain deposits.",
    fix: "Account for address aliasing in cross-chain messaging. Use msg.sender where possible.",
    url: "https://docs.optimism.io/chain/differences",
  },

  // ── Moderate ──────────────────────────────────────────────
  {
    id: "SOL006",
    target: "solidity",
    severity: "moderate",
    pattern: /\bselfdestruct\s*\(/,
    title: "selfdestruct only sends ETH post-Cancun, does not destroy contract",
    detail:
      "After Cancun (EIP-6780), selfdestruct only destroys contracts if called in the same transaction as CREATE/CREATE2. Otherwise it just sends ETH without removing bytecode. Base adopted Cancun EIPs via Ecotone.",
    fix: "Do not rely on selfdestruct to clear contract state. Use a paused/disabled pattern instead.",
    url: "https://docs.optimism.io/chain/differences",
  },
  {
    id: "SOL007",
    target: "solidity",
    severity: "moderate",
    pattern: /7200|50400|216000/,
    title: "Hardcoded block count may assume 12-second blocks",
    detail:
      "Base produces blocks every 2 seconds, not 12. Common Ethereum constants like 7200 (1 day at 12s), 50400 (1 week), or 216000 (1 month) will resolve to ~1/6 the expected duration on Base.",
    fix: "Use block.timestamp for time-based logic, or adjust block counts for 2-second block times.",
    url: "https://docs.base.org/chain/fees",
  },
  {
    id: "SOL008",
    target: "solidity",
    severity: "moderate",
    pattern: /\bgasleft\s*\(\s*\)/,
    title: "gasleft() does not reflect the L1 data fee component",
    detail:
      "On Base, every transaction pays an L2 execution fee plus an L1 data fee. gasleft() only reflects L2 execution gas. Gas estimation logic based solely on gasleft() will underestimate true transaction cost.",
    fix: "Query the GasPriceOracle at 0x420000000000000000000000000000000000000F for L1 fee estimation.",
    url: "https://docs.base.org/chain/fees",
  },
  {
    id: "SOL009",
    target: "solidity",
    severity: "moderate",
    pattern: /eth_estimateGas|estimateGas/,
    title: "eth_estimateGas does not include L1 data fee",
    detail:
      "On Base, eth_estimateGas only returns the L2 execution gas. It does not account for the L1 data fee component, which can be the larger portion of total cost.",
    fix: "Use GasPriceOracle.getL1Fee() or viem's OP Stack estimateTotalFee() for accurate cost estimation.",
    url: "https://docs.base.org/chain/fees",
  },

  // ── Info ──────────────────────────────────────────────────
  {
    id: "SOL010",
    target: "solidity",
    severity: "info",
    pattern: /pragma solidity/,
    title: "Verify EVM version compatibility with Base",
    detail:
      "Base supports Cancun EIPs (including PUSH0) via the Ecotone upgrade. Ensure your Solidity compiler targets a compatible EVM version.",
    fix: "Set evmVersion to 'cancun' or later in your compiler config for full Base compatibility.",
    url: "https://docs.base.org/chain/fees",
  },
];
