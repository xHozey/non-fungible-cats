import { network } from "hardhat";
import { writeFileSync, readFileSync } from "fs";

const deploy = async () => {
  const { ethers } = await network.connect();
  const nappingCat = await ethers.deployContract("NappingCat", [100000000000000]);
  await nappingCat.waitForDeployment();
  const address = await nappingCat.getAddress();
  for (let i = 0; i < 3; i++) {
    const filename = `./scripts/nfts/${i}.json`;
    const content = JSON.parse(readFileSync(filename, "utf8"));
    const tx = await nappingCat.mint(i, content.name, content.image);
    await tx.wait()
  }
  const data = { address: address };
  writeFileSync("./interface/assets/deployment.json", JSON.stringify(data));
};

deploy();
