import { ethers } from "ethers";
import {
  getShopAbi,
  getTokenAbi,
} from "../api/backend";

export async function getProvider() {
  return new ethers.BrowserProvider(window.ethereum);
}

export async function getSigner() {
  const provider = await getProvider();
  return provider.getSigner();
}

export async function getShopContract(shopAddress) {
  const signer = await getSigner();
  const abi = await getShopAbi();

  return new ethers.Contract(
    shopAddress,
    abi,
    signer
  );
}

export async function getTokenContract(tokenAddress) {
  const signer = await getSigner();
  const abi = await getTokenAbi();

  return new ethers.Contract(
    tokenAddress,
    abi,
    signer
  );
}