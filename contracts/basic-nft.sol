//SPDX-License-Identifier: MIT

pragma solidity ^0.8.4;

contract BasicNFT {
    string nftName;
    struct URI {
        string name;
        string image;
    }
    mapping(uint => address) private owners;
    mapping(uint => URI) private metadata;

    constructor(string memory _nftName) {
        nftName = _nftName;
    }

    function ownerOf(uint identifier) public view returns (address) {
        return owners[identifier];
    }

    function TokenURI(uint identifier) public view returns (URI memory) {
        return metadata[identifier];
    }

    function transfer(uint identifier, address to) public {
        require(owners[identifier] != address(0), "nft doesn't exists");
        require(owners[identifier] == msg.sender, "your not the nft owner");
        require(to != address(0), "Invalid recipient");
        owners[identifier] = to;
    }
}
