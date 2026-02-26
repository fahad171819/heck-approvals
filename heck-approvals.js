# heck-approvals
import { ethers } from "ethers";  const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");  const walletAddress = "YOUR_WALLET_ADDRESS"; const tokenAddress = "ERC20_TOKEN_ADDRESS";  const abi = [   "function allowance(address owner, address spender) view returns (uint256)" ];  async function checkAllowance() {   const token 
import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");

const walletAddress = "YOUR_WALLET_ADDRESS";
const tokenAddress = "ERC20_TOKEN_ADDRESS";

const abi = [
  "function allowance(address owner, address spender) view returns (uint256)"
];

async function checkAllowance() {
  const token = new ethers.Contract(tokenAddress, abi, provider);
  const spender = "SPENDER_ADDRESS";

  const allowance = await token.allowance(walletAddress, spender);
  console.log("Allowance:", allowance.toString());
}

checkAllowance();
