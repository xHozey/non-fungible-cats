import { ethers } from "https://cdnjs.cloudflare.com/ajax/libs/ethers/6.15.0/ethers.js";

let provider;
let signer
let contract
let address;
const CONTRACT_ABI = ["function listToken(uint256 id, uint256 price) public", "function buyToken(uint256 id) public payable"]

export const connectWallet = async () => {
    const deploymentRes = await fetch("/interface/assets/deployment.json")
    const deployment = await deploymentRes.json()
    provider = new ethers.BrowserProvider(window.ethereum)
    const accounts = await provider.send("eth_requestAccounts", [])
    address = accounts[0]
    signer = await provider.getSigner(address)
    contract = new ethers.Contract(deployment.address, CONTRACT_ABI, signer)
    return address
}