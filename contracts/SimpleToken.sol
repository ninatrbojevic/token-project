// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract SimpleToken {
    string public name;
    string public symbol;
    uint8 public decimals;

    uint256 public totalSupply;
    address public owner;

    mapping(address => uint256) private balances;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Mint(address indexed to, uint256 value);
    event Burn(address indexed from, uint256 value);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    constructor(
        string memory _name,
        string memory _symbol,
        uint8 _decimals,
        uint256 _initialSupply
    ) {
        name = _name;
        symbol = _symbol;
        decimals = _decimals;

        owner = msg.sender;

        totalSupply = _initialSupply;
        balances[owner] = _initialSupply;

        emit Transfer(address(0), owner, _initialSupply);
    }

    function balanceOf(address account) external view returns (uint256) {
        return balances[account];
    }

    function transfer(address to, uint256 amount) external returns (bool) {
        require(to != address(0), "Invalid recipient");
        require(balances[msg.sender] >= amount, "Insufficient balance");

        balances[msg.sender] -= amount;
        balances[to] += amount;

        emit Transfer(msg.sender, to, amount);
        return true;
    }

    function mint(uint256 amount) external onlyOwner returns (bool) {
        totalSupply += amount;
        balances[owner] += amount;

        emit Mint(owner, amount);
        emit Transfer(address(0), owner, amount);
        return true;
    }

    function burn(uint256 amount) external onlyOwner returns (bool) {
        require(balances[owner] >= amount, "Owner balance too low");

        balances[owner] -= amount;
        totalSupply -= amount;

        emit Burn(owner, amount);
        emit Transfer(owner, address(0), amount);
        return true;
    }
}