require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.24",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",
      accounts: [
        "0x358e16b09845392ab28d6300c62fbd2db8e4ad19f63275b1249d8f60a0643985",
        "0xbf6ab6d1f35a036cf0c8bc2d3f3f8312656957edc42e80bfc7206b331024d563",
        "0xe77c619f61ea179f99fc80f8f7b97dff1822f44f2456146810209945077d9b17"
      ], // dodat ćemo private key u idućem koraku
    },
  },
};