//SPDX-License-Identifier: MIT

pragma solidity ^0.8.4;

import {BasicNFT} from "./basic-nft.sol";

contract NappingCat is BasicNFT("Napping Cats") {

    mapping(uint256 => uint256) public availableNft;

    uint256 public initialPrice;
    address deployer;

    constructor(uint256 _initPrice) {
        initialPrice = _initPrice;
        deployer = msg.sender;
    }

    function listToken(uint256 id, uint256 price) public {
        require(deployer == msg.sender, "unauthorized");
        availableNft[id] = price;
    }

    function buyToken(uint256 id) public payable {
        require(msg.value > availableNft[id], "no enough cash");
    }
}
