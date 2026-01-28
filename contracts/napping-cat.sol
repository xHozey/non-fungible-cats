//SPDX-License-Identifier: MIT

pragma solidity ^0.8.4;

import {BasicNFT} from "./basic-nft.sol";

contract NappingCat is BasicNFT("Napping Cats") {
    mapping(uint256 => uint256) public availableNft;
    uint256[] public allNFTs;
    uint256 public initialPrice;
    address private deployer;

    constructor(uint256 _initPrice) {
        initialPrice = _initPrice;
        deployer = msg.sender;
    }

    function listToken(uint256 id, uint256 price) public {
        require(owners[id] == msg.sender, "unauthorized");
        availableNft[id] = price;
    }

    function buyToken(uint256 id) public payable {
        uint256 price = availableNft[id];
        address seller = ownerOf(id);

        require(price > 0, "not for sale");
        require(msg.value >= price, "not enough cash");
        require(seller != msg.sender, "can't buy your own NFT");

        owners[id] = msg.sender;
        availableNft[id] = 0;

        (bool success, ) = seller.call{value: price}("");
        require(success, "payment to seller failed");
    }

    function mint(
        uint256 id,
        string memory _name,
        string memory _image
    ) public {
        require(msg.sender == deployer, "you are not the deployer");
        owners[id] = address(this);
        metadata[id] = URI({name: _name, image: _image});
        availableNft[id] = initialPrice;
        allNFTs.push(id);
    }

    function getAllNFTs() public view returns (uint256[] memory) {
        return allNFTs;
    }
}
