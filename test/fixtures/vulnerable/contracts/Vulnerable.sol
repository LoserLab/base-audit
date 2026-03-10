// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Vulnerable {
    address public owner;
    mapping(address => uint256) public balances;

    constructor() {
        owner = msg.sender;
    }

    // High: block.coinbase
    function getCoinbase() external view returns (address) {
        return block.coinbase;
    }

    // High: prevrandao
    function getRandom() external view returns (uint256) {
        return uint256(keccak256(abi.encodePacked(block.prevrandao, block.timestamp)));
    }

    // High: block.difficulty
    function pseudoRandom() external view returns (uint256) {
        return uint256(keccak256(abi.encodePacked(block.difficulty, block.timestamp)));
    }

    // High: tx.origin
    function getOrigin() external view returns (address) {
        return tx.origin;
    }

    // Moderate: selfdestruct
    function destroy() external {
        require(msg.sender == owner, "Not owner");
        selfdestruct(payable(owner));
    }

    // Moderate: hardcoded block count (7200 = 1 day at 12s blocks)
    uint256 public constant BLOCKS_PER_DAY = 7200;

    // Moderate: gasleft()
    function gasCheck() external view returns (uint256) {
        return gasleft();
    }

    function deposit() external payable {
        balances[msg.sender] += msg.value;
    }
}
