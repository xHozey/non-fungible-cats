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
  console.log(accounts);
  address = accounts[0];
  signer = await provider.getSigner(address);
  contract = new ethers.Contract(deployment.address, CONTRACT_ABI, signer);
  return address;
};

export const listNfts = async () => {
  const totalNFTs = await contract.getAllNFTs();
  const nfts = [];

  for (const id of totalNFTs) {
    const metadata = await contract.TokenURI(id);
    const owner = await contract.ownerOf(id);
    const price = await contract.availableNft(id);

    if (price > 0 || owner.toLowerCase() === address.toLowerCase()) {
      nfts.push({
        id,
        ...metadata,
        price,
        owner,
      });
    }
  }

  return nfts;
};

export const buyNFT = async (id) => {
  try {
    const price = await contract.availableNft(id);
    const tx = await contract.buyToken(id, { value: price });
    await tx.wait();
    alert("NFT purchased!");
  } catch (err) {
    console.error("Buy NFT failed:", err);
    alert("Failed to buy NFT. See console for details.");
  }
};

export const listNFT = async (id) => {
  console.log(id)
  try {
    const priceInWei = prompt("Enter price in wei for this NFT:");
    if (!priceInWei) return;

    const tx = await contract.listToken(id, priceInWei);
    await tx.wait();

    alert(`NFT ${id} is now listed for ${priceInWei} ETH!`);
  } catch (err) {
    console.error("Listing failed:", err);
    alert("Failed to list NFT. See console for details.");
  }
};

window.listNFT = listNFT;
window.buyNFT = buyNFT;
