const API_URL = "http://127.0.0.1:5000/api";

export async function getInfo() {
  const response = await fetch(`${API_URL}/info`);
  return response.json();
}

export async function getTokenBalance(address) {
  const response = await fetch(`${API_URL}/token-balance/${address}`);
  return response.json();
}

export async function getShopAbi() {
  const response = await fetch(`${API_URL}/shop-abi`);
  return response.json();
}

export async function getTokenAbi() {
  const response = await fetch(`${API_URL}/token-abi`);
  return response.json();
}