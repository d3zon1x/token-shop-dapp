import { useEffect, useState } from "react";
import { ethers } from "ethers";

import Wallet from "../components/Wallet";
import ShopInfo from "../components/ShopInfo";
import BuySellPanel from "../components/BuySellPanel";
import AdminPanel from "../components/AdminPanel";
import Modal from "../components/Modal";

import {
  getInfo,
  getTokenBalance,
} from "../api/backend";

import {
  getShopContract,
  getTokenContract,
} from "../blockchain/contracts";

function App() {
  const [info, setInfo] = useState(null);

  const [account, setAccount] = useState("");

  const [tokenBalance, setTokenBalance] =
    useState("0");

  const [buyAmount, setBuyAmount] =
    useState("10");

  const [newPrice, setNewPrice] =
    useState("0.001");

  const [newLimit, setNewLimit] =
    useState("1000");

  const [modal, setModal] = useState(null);
  const [loading, setLoading] = useState(false);

  async function loadInfo() {
    const data = await getInfo();
    setInfo(data);
  }

  async function loadBalance(address) {
    const data =
      await getTokenBalance(address);

    setTokenBalance(data.balance);
  }

  async function connectWallet() {
    try {
      if (!window.ethereum) {
        setModal({ title: "MetaMask Missing", message: "Install MetaMask to use this dApp." });
        return;
      }

      const accounts =
        await window.ethereum.request({
          method: "eth_requestAccounts",
        });

      setAccount(accounts[0]);

      await loadBalance(accounts[0]);
    } catch (e) {
      setModal({ title: "Wallet Error", message: String(e) });
    }
  }

  function unlinkWallet() {
    setAccount("");
    setTokenBalance("0");
    setModal({ title: "Disconnected", message: "MetaMask has been unlinked." });
  }

  async function buyTokens() {
    setLoading(true);
    const shop =
      await getShopContract(
        info.shopAddress
      );

    const amount =
      ethers.parseUnits(buyAmount, 18);

    const price =
      BigInt(info.tokenPrice);

    const cost =
      (amount * price) /
      ethers.parseEther("1");

    try {
      const tx = await shop.buy(amount, {
        value: cost,
      });

      await tx.wait();

      await loadInfo();
      await loadBalance(account);
      setModal({ title: "Success", message: "Tokens purchased successfully." });
    } catch (e) {
      setModal({ title: "Purchase Failed", message: String(e) });
    } finally {
      setLoading(false);
    }
  }

  async function approveTokens() {
    setLoading(true);
    const token =
      await getTokenContract(
        info.tokenAddress
      );

    const amount =
      ethers.parseUnits(buyAmount, 18);

    try {
      const tx =
        await token.approve(
          info.shopAddress,
          amount
        );

      await tx.wait();
      setModal({ title: "Success", message: "Approve transaction confirmed." });
    } catch (e) {
      setModal({ title: "Approve Failed", message: String(e) });
    } finally {
      setLoading(false);
    }
  }

  async function sellTokens() {
    setLoading(true);
    const shop =
      await getShopContract(
        info.shopAddress
      );

    const amount =
      ethers.parseUnits(buyAmount, 18);

    try {
      const tx =
        await shop.sell(amount);

      await tx.wait();

      await loadInfo();
      await loadBalance(account);
      setModal({ title: "Success", message: "Tokens sold successfully." });
    } catch (e) {
      // Provide a clearer message for common failure modes
      const msg = String(e).toLowerCase();
      if (msg.includes("shop has not enough eth") || msg.includes("insufficient")) {
        setModal({ title: "Sell Failed", message: "Shop has insufficient ETH to pay for this sale." });
      } else {
        setModal({ title: "Sell Failed", message: String(e) });
      }
    } finally {
      setLoading(false);
    }
  }

  async function setPrice() {
    setLoading(true);
    try {
      const shop =
        await getShopContract(
          info.shopAddress
        );

      const tx =
        await shop.setPrice(
          ethers.parseEther(newPrice)
        );

      await tx.wait();

      await loadInfo();
      setModal({ title: "Success", message: "Token price updated." });
    } catch (e) {
      setModal({ title: "Update Failed", message: String(e) });
    } finally {
      setLoading(false);
    }
  }

  async function setMaxTokens() {
    setLoading(true);
    try {
      const shop =
        await getShopContract(
          info.shopAddress
        );

      const tx =
        await shop.setMaxTokensPerBuy(
          ethers.parseUnits(
            newLimit,
            18
          )
        );

      await tx.wait();

      await loadInfo();
      setModal({ title: "Success", message: "Purchase limit updated." });
    } catch (e) {
      setModal({ title: "Update Failed", message: String(e) });
    } finally {
      setLoading(false);
    }
  }

  function formatTokens(value) {
  if (!value) return "0";
  return ethers.formatUnits(value, 18);
  }

  function formatEth(value) {
    if (!value) return "0";
    return ethers.formatEther(value);
  }

  function shortenAddress(address) {
    if (!address) return "-";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }

  useEffect(() => {
    loadInfo();
  }, []);

  const isOwner = account && info?.owner && account.toLowerCase() === info.owner.toLowerCase();


  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-600/20 blur-3xl" />
        <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                Web3 token marketplace
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                TokenShop DApp
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Buy and sell ERC20 tokens through a smart contract with price control, supply limits, and owner permissions.
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-300">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">React</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Vite</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Tailwind</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">ethers.js</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">MetaMask</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {!account ? (
                <button
                  className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:shadow-indigo-500/40"
                  onClick={connectWallet}
                >
                  Connect MetaMask
                </button>
              ) : (
                <>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left">
                    <div className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Connected wallet</div>
                    <div className="mt-1 font-mono text-sm text-white">{shortenAddress(account)}</div>
                  </div>
                  <button
                    className="inline-flex items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/10 px-5 py-3 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/20"
                    onClick={unlinkWallet}
                  >
                    Unlink MetaMask
                  </button>
                </>
              )}
            </div>
          </div>
        </header>

        <section className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Status</div>
            <div className="mt-2 text-lg font-semibold text-white">{info?.connected ? "Blockchain online" : "Connecting to blockchain"}</div>
            <p className="mt-1 text-sm text-slate-300">Local backend and smart contracts are being queried from the Flask API.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Role</div>
            <div className="mt-2 text-lg font-semibold text-white">{isOwner ? "Owner access" : "User access"}</div>
            <p className="mt-1 text-sm text-slate-300">Only the owner can change price and max tokens per buy.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Network</div>
            <div className="mt-2 text-lg font-semibold text-white">Hardhat Localhost</div>
            <p className="mt-1 text-sm text-slate-300">Chain ID 31337 for presentation and local testing.</p>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="space-y-6">
            {account && (
              <Wallet
                account={account}
                shortAccount={shortenAddress(account)}
                tokenBalance={`${formatTokens(tokenBalance)} PTK`}
              />
            )}

            {info && (
              <ShopInfo
                info={{
                  ...info,
                  shortTokenAddress: shortenAddress(info.tokenAddress),
                  shortShopAddress: shortenAddress(info.shopAddress),
                  tokenPrice: `${formatEth(info.tokenPrice)} ETH`,
                  maxTokensPerBuy: `${formatTokens(info.maxTokensPerBuy)} PTK`,
                  shopTokenBalance: `${formatTokens(info.shopTokenBalance)} PTK`,
                  shopETHBalance: `${formatEth(info.shopETHBalance)} ETH`,
                }}
              />
            )}
          </aside>

          <section className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
              <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                    Trading
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Buy, approve, and sell tokens</h2>
                  <p className="mt-1 text-sm text-slate-300">
                    Approve is required before Sell. Use Buy to acquire tokens directly from the shop.
                  </p>
                </div>

                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100">
                  <div className="font-semibold">Tip</div>
                  <div className="text-cyan-50/80">Always confirm you have enough ETH and shop liquidity before trading.</div>
                </div>
              </div>

              {info && (
                <BuySellPanel
                  buyAmount={buyAmount}
                  setBuyAmount={setBuyAmount}
                  buyTokens={buyTokens}
                  approveTokens={approveTokens}
                  sellTokens={sellTokens}
                  disabled={loading}
                />
              )}
            </div>

            {isOwner && info && (
              <AdminPanel
                newPrice={newPrice}
                setNewPrice={setNewPrice}
                setPrice={setPrice}
                newLimit={newLimit}
                setNewLimit={setNewLimit}
                setMaxTokens={setMaxTokens}
                disabled={loading}
              />
            )}
          </section>
        </div>

        {modal && (
          <Modal
            title={modal.title}
            message={modal.message}
            onClose={() => setModal(null)}
            actions={
              <button
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
                onClick={() => setModal(null)}
              >
                OK
              </button>
            }
          />
        )}
      </main>
    </div>
  );
}

export default App;