// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract TokenShop is Ownable {
    IERC20 public token;

    uint256 public tokenPrice;
    uint256 public maxTokensPerBuy;

    event TokensBought(address indexed buyer, uint256 amount, uint256 cost);
    event TokensSold(address indexed seller, uint256 amount, uint256 income);
    event PriceChanged(uint256 oldPrice, uint256 newPrice);
    event MaxTokensPerBuyChanged(uint256 oldLimit, uint256 newLimit);

    constructor(address tokenAddress, uint256 initialPrice, uint256 initialMaxTokensPerBuy)
        Ownable(msg.sender)
    {
        require(tokenAddress != address(0), "Invalid token address");
        require(initialPrice > 0, "Price must be greater than 0");
        require(initialMaxTokensPerBuy > 0, "Limit must be greater than 0");

        token = IERC20(tokenAddress);
        tokenPrice = initialPrice;
        maxTokensPerBuy = initialMaxTokensPerBuy;
    }

    function buy(uint256 amount) external payable {
        require(amount > 0, "Amount must be greater than 0");
        require(amount <= maxTokensPerBuy, "Amount exceeds buy limit");

        uint256 cost = (amount * tokenPrice) / 1 ether;

        require(msg.value == cost, "Incorrect ETH amount");
        require(token.balanceOf(address(this)) >= amount, "Not enough tokens in shop");

        bool success = token.transfer(msg.sender, amount);
        require(success, "Token transfer failed");

        emit TokensBought(msg.sender, amount, cost);
    }

    function sell(uint256 amount) external {
        require(amount > 0, "Amount must be greater than 0");

        uint256 income = (amount * tokenPrice) / 1 ether;

        require(address(this).balance >= income, "Shop has not enough ETH");

        bool success = token.transferFrom(msg.sender, address(this), amount);
        require(success, "Token transferFrom failed");

        payable(msg.sender).transfer(income);

        emit TokensSold(msg.sender, amount, income);
    }

    function setPrice(uint256 newPrice) external onlyOwner {
        require(newPrice > 0, "Price must be greater than 0");

        uint256 oldPrice = tokenPrice;
        tokenPrice = newPrice;

        emit PriceChanged(oldPrice, newPrice);
    }

    function setMaxTokensPerBuy(uint256 newLimit) external onlyOwner {
        require(newLimit > 0, "Limit must be greater than 0");

        uint256 oldLimit = maxTokensPerBuy;
        maxTokensPerBuy = newLimit;

        emit MaxTokensPerBuyChanged(oldLimit, newLimit);
    }

    function withdrawETH(uint256 amount) external onlyOwner {
        require(amount <= address(this).balance, "Not enough ETH");

        payable(owner()).transfer(amount);
    }

    function shopTokenBalance() external view returns (uint256) {
        return token.balanceOf(address(this));
    }

    function shopETHBalance() external view returns (uint256) {
        return address(this).balance;
    }

    function getOwner() external view returns (address) {
        return owner();
    }
}
