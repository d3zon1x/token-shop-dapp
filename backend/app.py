from flask import Flask, jsonify
from flask_cors import CORS
from web3 import Web3
import json
import os

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

w3 = Web3(Web3.HTTPProvider("http://127.0.0.1:8545"))

with open(os.path.join(BASE_DIR, "deployments/contracts.json")) as f:
    addresses = json.load(f)

with open(os.path.join(BASE_DIR, "artifacts/contracts/MyToken.sol/MyToken.json")) as f:
    token_abi = json.load(f)["abi"]

with open(os.path.join(BASE_DIR, "artifacts/contracts/TokenShop.sol/TokenShop.json")) as f:
    shop_abi = json.load(f)["abi"]

token = w3.eth.contract(
    address=Web3.to_checksum_address(addresses["tokenAddress"]),
    abi=token_abi
)

shop = w3.eth.contract(
    address=Web3.to_checksum_address(addresses["shopAddress"]),
    abi=shop_abi
)

@app.route("/api/info")
def info():
    return jsonify({
        "connected": w3.is_connected(),
        "tokenAddress": addresses["tokenAddress"],
        "shopAddress": addresses["shopAddress"],
        "owner": shop.functions.getOwner().call(),
        "tokenPrice": str(shop.functions.tokenPrice().call()),
        "maxTokensPerBuy": str(shop.functions.maxTokensPerBuy().call()),
        "shopTokenBalance": str(shop.functions.shopTokenBalance().call()),
        "shopETHBalance": str(shop.functions.shopETHBalance().call())
    })

@app.route("/api/token-balance/<address>")
def token_balance(address):
    checksum = Web3.to_checksum_address(address)
    balance = token.functions.balanceOf(checksum).call()

    return jsonify({
        "address": address,
        "balance": str(balance)
    })

@app.route("/api/shop-abi")
def get_shop_abi():
    return jsonify(shop_abi)

@app.route("/api/token-abi")
def get_token_abi():
    return jsonify(token_abi)


if __name__ == "__main__":
    app.run(debug=True, port=5000)