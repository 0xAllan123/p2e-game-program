import * as anchor from "@project-serum/anchor";
import { Program } from "@project-serum/anchor";
import { p2e } from "../target/types/p2e";

describe("p2e", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.p2e as Program<p2e>;

  it("Is initialized!", async () => {
    // Add your test here.
    const tx = await program.methods.initialize().rpc();
    console.log("Your transaction signature", tx);
  });
});
