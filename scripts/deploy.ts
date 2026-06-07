import { network } from "hardhat";
import { parseEther } from "viem";

async function main() {
  const { viem } = await network.connect();

  const [deployer] = await viem.getWalletClients();

  console.log("Deploying contracts with account:", deployer.account.address);

  const initialSupply = parseEther("1000000");
  const tokenPrice = parseEther("0.001");
  const maxTokensPerBuy = parseEther("1000");

  const token = await viem.deployContract("MyToken", [initialSupply]);

  console.log("MyToken deployed to:", token.address);

  const shop = await viem.deployContract("TokenShop", [
    token.address,
    tokenPrice,
    maxTokensPerBuy,
  ]);

  console.log("TokenShop deployed to:", shop.address);

  const depositAmount = parseEther("500000");

  await token.write.transfer([shop.address, depositAmount]);

  console.log("Deposited tokens to shop:", depositAmount.toString());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});