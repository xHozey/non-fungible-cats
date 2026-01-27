import {connectWallet} from './blockchain.js'

document.getElementById('wallet').addEventListener('click', async () => {
    const address = await connectWallet()
    document.getElementById('address').textContent = address
})