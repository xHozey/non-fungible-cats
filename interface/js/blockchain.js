import { ethers } from "https://cdnjs.cloudflare.com/ajax/libs/ethers/6.15.0/ethers.js";

let provider;
let signer;
let contract;
let address;

const CONTRACT_ABI = [
  "function listToken(uint256 id, uint256 price) public",
  "function buyToken(uint256 id) public payable",
  "function availableNft(uint256 id) view returns (uint256)",
  "function TokenURI(uint256 id) view returns (tuple(string name, string image))",
  "function ownerOf(uint256 id) view returns (address)",
  "function getAllNFTs() view returns (uint256[])",
];

export const connectWallet = async () => {
  try {
    const HARDHAT_CHAIN_ID = "0x7a69";
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: HARDHAT_CHAIN_ID }],
    });
  } catch (e) {
    alert("no testing network");
    console.error(e);
    return "failed to connect";
  }

  const deploymentRes = await fetch("/interface/assets/deployment.json");
  const deployment = await deploymentRes.json();
  provider = new ethers.BrowserProvider(window.ethereum);
  const accounts = await provider.send("eth_requestAccounts", []);
  address = accounts[0];
  signer = await provider.getSigner(address);
  contract = new ethers.Contract(deployment.address, CONTRACT_ABI, signer);
  return address;
};

export const listNfts = async () => {
  const totalNFTs = await contract.getAllNFTs();
  const nfts = [];

  for (const id of totalNFTs) {
    const price = await contract.availableNft(id);
    if (price > 0) {
      const metadata = await contract.TokenURI(id);
      nfts.push({ id, ...metadata, price: ethers.formatEther(price) });
    }
  }

  return nfts;
};

export const buyNFT = async (id) => {
  const price = await contract.availableNft(id);
  const tx = await contract.buyToken(id, { value: price });
  await tx.wait();
  alert("NFT purchased!");
};
