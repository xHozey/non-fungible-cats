import { network } from "hardhat"
import { writeFileSync } from "fs"

const deploy = async () => {
    const { ethers } = await network.connect()
    const basicNFT = await ethers.deployContract("NappingCat", [100])
    await basicNFT.waitForDeployment()
    const address = await basicNFT.getAddress()
    const data = { "address": address }
    writeFileSync("./interface/assets/deployment.json", JSON.stringify(data))
}

deploy()