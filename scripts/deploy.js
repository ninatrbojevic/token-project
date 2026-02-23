const hre = require("hardhat");

async function main() {
  const Token = await hre.ethers.getContractFactory("SimpleToken");

  const initialSupply = hre.ethers.parseUnits("1000000", 18);

  const token = await Token.deploy("MyToken", "MTK", 18, initialSupply);
  await token.waitForDeployment();

  console.log("Token deployed to:", await token.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});