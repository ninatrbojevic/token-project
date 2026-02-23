require("dotenv").config();
const express = require("express");
const { ethers } = require("ethers");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const RPC_URL = process.env.RPC_URL;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const TOKEN_ADDRESS = process.env.TOKEN_ADDRESS;

if (!RPC_URL || !PRIVATE_KEY || !TOKEN_ADDRESS) {
  console.error("Missing RPC_URL, PRIVATE_KEY or TOKEN_ADDRESS in .env");
  process.exit(1);
}

const provider = new ethers.JsonRpcProvider(RPC_URL);
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

// Minimal ABI
const ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function owner() view returns (address)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address,uint256) returns (bool)",
  "function mint(uint256) returns (bool)",
  "function burn(uint256) returns (bool)"
];

const token = new ethers.Contract(TOKEN_ADDRESS, ABI, wallet);

async function tokenMeta() {
  const [name, symbol, decimals, owner] = await Promise.all([
    token.name(),
    token.symbol(),
    token.decimals(),
    token.owner()
  ]);

  return {
    tokenAddress: TOKEN_ADDRESS,
    rpcUrl: RPC_URL,
    owner,
    name,
    symbol,
    decimals: Number(decimals)
  };
}

app.get("/api/meta", async (_req, res) => {
  try {
    res.json(await tokenMeta());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/balance/:address", async (req, res) => {
  try {
    const address = req.params.address;
    const bal = await token.balanceOf(address);
    res.json({ address, balance: bal.toString() });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post("/api/transfer", async (req, res) => {
  try {
    const { to, amount } = req.body; // amount is string in token units, e.g. "12.5"
    const decimals = await token.decimals();
    const value = ethers.parseUnits(String(amount), decimals);

    const tx = await token.transfer(to, value);
    const receipt = await tx.wait();

    res.json({ txHash: tx.hash, status: receipt.status });
  } catch (e) {
    res.status(400).json({ error: e.shortMessage || e.message });
  }
});

app.post("/api/mint", async (req, res) => {
  try {
    const { amount } = req.body;
    const decimals = await token.decimals();
    const value = ethers.parseUnits(String(amount), decimals);

    const tx = await token.mint(value);
    const receipt = await tx.wait();

    res.json({ txHash: tx.hash, status: receipt.status });
  } catch (e) {
    res.status(400).json({ error: e.shortMessage || e.message });
  }
});

app.post("/api/burn", async (req, res) => {
  try {
    const { amount } = req.body;
    const decimals = await token.decimals();
    const value = ethers.parseUnits(String(amount), decimals);

    const tx = await token.burn(value);
    const receipt = await tx.wait();

    res.json({ txHash: tx.hash, status: receipt.status });
  } catch (e) {
    res.status(400).json({ error: e.shortMessage || e.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`UI server running on http://127.0.0.1:${process.env.PORT || 3000}`);
});