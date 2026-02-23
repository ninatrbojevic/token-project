const hre = require("hardhat");

async function main() {
  const [owner, acc2, acc3] = await hre.ethers.getSigners();

  const TOKEN_ADDRESS = "0x803B60EaC29FCd5113D27e1BF45DF12527F3512d";
  const token = await hre.ethers.getContractAt("SimpleToken", TOKEN_ADDRESS);

  const fmt = (x) => hre.ethers.formatUnits(x, 18);

  console.log("== Addresses ==");
  console.log("Owner:", owner.address);
  console.log("Acc2 :", acc2.address);
  console.log("Acc3 :", acc3.address);

  console.log("\n== Balances BEFORE ==");
  console.log("Owner:", fmt(await token.balanceOf(owner.address)));
  console.log("Acc2 :", fmt(await token.balanceOf(acc2.address)));
  console.log("Acc3 :", fmt(await token.balanceOf(acc3.address)));
  console.log("TotalSupply:", fmt(await token.totalSupply()));

  // 1) Mint 5000 MTK to acc2 (owner only)
  console.log("\n== MINT 5000 to Acc2 ==");
  await (await token.mint(acc2.address, hre.ethers.parseUnits("5000", 18))).wait();

  // 2) Transfer 1200 MTK from acc2 to acc3
  console.log("\n== TRANSFER 1200 from Acc2 -> Acc3 ==");
  const tokenAsAcc2 = token.connect(acc2);
  await (await tokenAsAcc2.transfer(acc3.address, hre.ethers.parseUnits("1200", 18))).wait();

  // 3) Burn 2000 MTK from owner (owner only)
  console.log("\n== BURN 2000 from Owner ==");
  await (await token.burn(hre.ethers.parseUnits("2000", 18))).wait();

  console.log("\n== Balances AFTER ==");
  console.log("Owner:", fmt(await token.balanceOf(owner.address)));
  console.log("Acc2 :", fmt(await token.balanceOf(acc2.address)));
  console.log("Acc3 :", fmt(await token.balanceOf(acc3.address)));
  console.log("TotalSupply:", fmt(await token.totalSupply()));

  console.log("\nDone.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});