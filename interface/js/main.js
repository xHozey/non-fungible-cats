import { connectWallet, listNfts } from "./blockchain.js";

document.getElementById("wallet").addEventListener("click", async () => {
  const address = await connectWallet();
  document.getElementById("address").textContent = address;
  const nftsForSale = await listNfts();
  nftsForSale.forEach((nft) => {
    const container = document.createElement("div");
    container.innerHTML = `
    <img src="${nft.image || nft[1]}" width="100" />
    <p>${nft.name || nft[0]}</p>
    <p>Price: ${nft.price} ETH</p>
    <button onclick="buyNFT(${Number(nft.id)}, '${nft.price}')">Buy</button>
  `;
    document.body.appendChild(container);
  });
});
