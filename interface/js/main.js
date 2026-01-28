import { connectWallet, listNfts } from "./blockchain.js";

let currentAddress = null;

function staggerAnimation() {
  const cards = document.querySelectorAll(".nft-card");
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
}

function showLoading() {
  const content = document.getElementById("marketplace-content");
  content.innerHTML = `
    <div class="loading">
      <div class="loading-spinner"></div>
      <p style="color: var(--purple-shadow); font-size: 1.1rem;">Loading NFTs...</p>
    </div>
  `;
}

function showEmptyState() {
  const content = document.getElementById("marketplace-content");
  content.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">😿</div>
      <h2>No cats napping here yet</h2>
      <p>Connect your wallet to start exploring the marketplace</p>
    </div>
  `;
}

function renderNFTs(nfts, userAddress) {
  const content = document.getElementById("marketplace-content");

  if (!nfts || nfts.length === 0) {
    showEmptyState();
    return;
  }

  content.innerHTML = "";
  content.className = "marketplace-grid";

  nfts.forEach((nft) => {
    const card = document.createElement("div");
    card.className = "nft-card";

    const isOwner =
      nft.owner &&
      userAddress &&
      nft.owner.toLowerCase() === userAddress.toLowerCase();

    const imageUrl =
      nft.image ||
      nft[1] ||
      "https://via.placeholder.com/300x300/FFD4BA/6B4E71?text=Napping+Cat";
    const name = nft.name || nft[0] || "Sleepy Cat";
    const owner = nft.owner || "Unknown";
    const price = nft.price || "0";
    const id = nft.id !== undefined ? nft.id : nft[2] || 0;

    card.innerHTML = `
      <div class="nft-image-container">
        <img src="${imageUrl}" alt="${name}" onerror="this.src='https://via.placeholder.com/300x300/FFD4BA/6B4E71?text=Napping+Cat'" />
      </div>
      <h3 class="nft-name">${name}</h3>
      <div class="nft-details">
        <div class="nft-detail">
          <span class="nft-detail-label">Owner</span>
          <span class="nft-detail-value">${owner.substring(
            0,
            6
          )}...${owner.substring(owner.length - 4)}</span>
        </div>
        <div class="nft-detail">
          <span class="nft-detail-label">Token ID</span>
          <span class="nft-detail-value">#${id}</span>
        </div>
      </div>
      <div class="nft-price">${price} wei</div>
      ${
        isOwner
          ? `<button class="nft-button list" onclick="listNFT(${Number(
              id
            )})">List for Sale</button>`
          : `<button class="nft-button buy" onclick="buyNFT(${Number(
              id
            )})">Buy Now</button>`
      }
    `;

    content.appendChild(card);
  });

  staggerAnimation();
}

document.getElementById("wallet").addEventListener("click", async () => {
  try {
    const walletButton = document.getElementById("wallet");
    const addressDisplay = document.getElementById("address");

    walletButton.textContent = "Connecting...";
    walletButton.disabled = true;

    const address = await connectWallet();
    currentAddress = address;

    addressDisplay.textContent = `${address.substring(
      0,
      6
    )}...${address.substring(address.length - 4)}`;
    walletButton.textContent = "Connected";

    showLoading();

    try {
      const nftsForUser = await listNfts();
      renderNFTs(nftsForUser, address);
    } catch (error) {
      console.error("Error loading NFTs:", error);
      const content = document.getElementById("marketplace-content");
      content.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">😿</div>
          <h2>Oops! Something went wrong</h2>
          <p>We couldn't load the NFTs. Please try again.</p>
        </div>
      `;
    }
  } catch (error) {
    console.error("Wallet connection error:", error);
    const walletButton = document.getElementById("wallet");
    walletButton.textContent = "Connect Wallet";
    walletButton.disabled = false;
    alert("Failed to connect wallet. Please try again.");
  }
});

showEmptyState();
