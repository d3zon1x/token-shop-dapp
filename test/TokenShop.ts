import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { network } from "hardhat";
import { parseEther } from "viem";

describe("TokenShop", async function () {
  it("should sell tokens after approve", async function () {
    const [owner, buyer] = await viem.getWalletClients();

    const token = await viem.deployContract("MyToken", [parseEther("1000000")]);

    const shop = await viem.deployContract("TokenShop", [
      token.address,
      parseEther("0.001"),
      parseEther("1000"),
    ]);

    await token.write.transfer([shop.address, parseEther("500000")]);

    const buyerShop = await viem.getContractAt("TokenShop", shop.address, {
      client: { wallet: buyer },
    });

    const buyerToken = await viem.getContractAt("MyToken", token.address, {
      client: { wallet: buyer },
    });

    await buyerShop.write.buy([parseEther("10")], {
      value: parseEther("0.01"),
    });

    await buyerToken.write.approve([shop.address, parseEther("5")]);

    await buyerShop.write.sell([parseEther("5")]);

    const buyerBalance = await token.read.balanceOf([buyer.account.address]);

    assert.equal(buyerBalance, parseEther("5"));
  });

  it("only owner should change price", async function () {
    const [owner, buyer] = await viem.getWalletClients();

    const token = await viem.deployContract("MyToken", [parseEther("1000000")]);

    const shop = await viem.deployContract("TokenShop", [
      token.address,
      parseEther("0.001"),
      parseEther("1000"),
    ]);

    await shop.write.setPrice([parseEther("0.002")]);

    const price = await shop.read.tokenPrice();

    assert.equal(price, parseEther("0.002"));

    const buyerShop = await viem.getContractAt("TokenShop", shop.address, {
      client: { wallet: buyer },
    });

    await assert.rejects(async () => {
      await buyerShop.write.setPrice([parseEther("0.003")]);
    });
  });

  const { viem } = await network.connect();

  it("should deploy token and shop", async function () {
    const initialSupply = parseEther("1000000");
    const tokenPrice = parseEther("0.001");
    const maxTokensPerBuy = parseEther("1000");

    const token = await viem.deployContract("MyToken", [initialSupply]);

    const shop = await viem.deployContract("TokenShop", [
      token.address,
      tokenPrice,
      maxTokensPerBuy,
    ]);

    assert.ok(token.address);
    assert.ok(shop.address);
  });

  it("should buy tokens", async function () {
    const [owner, buyer] = await viem.getWalletClients();

    const token = await viem.deployContract("MyToken", [parseEther("1000000")]);

    const shop = await viem.deployContract("TokenShop", [
      token.address,
      parseEther("0.001"),
      parseEther("1000"),
    ]);

    await token.write.transfer([shop.address, parseEther("500000")]);

    const buyerShop = await viem.getContractAt("TokenShop", shop.address, {
      client: { wallet: buyer },
    });

    await buyerShop.write.buy([parseEther("10")], {
      value: parseEther("0.01"),
    });

    const balance = await token.read.balanceOf([buyer.account.address]);

    assert.equal(balance, parseEther("10"));
  });
});