import { connectWallet, listNfts } from "./blockchain.js";

document.getElementById("wallet").addEventListener("click", async () => {
  const address = await connectWallet();
  document.getElementById("address").textContent = address;
  const nftsForUser = await listNfts();

  nftsForUser.forEach((nft) => {
    const container = document.createElement("div");
    container.innerHTML = `
    <img src="${nft.image || nft[1]}" width="100" />
    <p>${nft.name || nft[0]}</p>
    <p>Owner: ${nft.owner}</p>
    <p>Price: ${nft.price} wei</p>
    ${
      nft.owner.toLowerCase() === address.toLowerCase()
        ? `<button onclick="listNFT(${Number(nft.id)})">List for sale</button>`
        : `<button onclick="buyNFT(${Number(nft.id)})">Buy</button>`
    }
  `;
    document.body.appendChild(container);
  });
});
