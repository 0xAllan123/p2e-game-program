# P2E Program

Solana on-chain **p2e / lottery** program built with [Anchor](https://www.anchor-lang.com/), plus a small **TypeScript CLI** for interacting with the deployed program.

This repository is structured as:

- **`p2e/`** – Anchor workspace (Rust program + TypeScript client)
  - `programs/p2e/` – on-chain program written in Rust
  - `cli/` – TypeScript CLI utilities to initialize a game, enter, and claim rewards
  - `Anchor.toml` – Anchor configuration (cluster, program IDs, scripts)
- **`test1.json`, `test2.json`** – example Solana keypair JSON files for local use with the CLI (you can replace these with your own).

---

## Prerequisites

To build and use this project you should have:

- **Rust** and **Cargo** (latest stable)
- **Solana CLI** (v1.10+ recommended)
- **Anchor CLI** (matching the `@project-serum/anchor` version in `p2e/package.json`)
- **Node.js** (LTS, e.g. 18.x) and **Yarn** or **npm**

You should also have a funded Solana keypair (for devnet/localnet you can use airdrops; for mainnet you must fund it yourself).

---

## Getting Started

Clone the repo and install JavaScript/TypeScript dependencies:

```bash
cd p2e
yarn install        # or: npm install
```

Build the Anchor workspace (on-chain program):

```bash
anchor build
```

Run the Anchor TypeScript tests (if present):

```bash
anchor test
```

> **Note**: `Anchor.toml` currently points to **localnet** for development, while the Rust program and CLI are configured with a specific deployed program ID for mainnet usage. Adjust these to match your own deployment if you re-deploy the program.

---

## CLI Usage (TypeScript)

The CLI in `p2e/cli/script.ts` is a small helper around the Anchor client that can:

- **initialize** the p2e vault
- **start a game** (`playGame`)
- **enter an existing game** (`enterGame`)
- **claim rewards** for the winning participant (`claimReward`)

The CLI expects:

- A valid **RPC endpoint** (mainnet by default; you can override via environment variable `RPC_ENDPOINT`).
- A valid **wallet keypair** set via `ANCHOR_WALLET` or via your Solana config directory.

Install CLI dependencies (if you have not already):

```bash
cd p2e
yarn install
```

### Environment configuration

Typical environment variables:

- **`RPC_ENDPOINT`** – optional; if set, the CLI will use this RPC URL instead of the built‑in mainnet endpoint.
- **`ANCHOR_WALLET`** – path to your keypair JSON file.  
  Example (Unix/macOS):

  ```bash
  export ANCHOR_WALLET=../test1.json
  ```

  Example (Windows PowerShell):

  ```powershell
  $env:ANCHOR_WALLET = "..\\test1.json"
  ```

The existing `package.json` scripts under `p2e/` include shortcuts that set `ANCHOR_WALLET` for you on POSIX systems:

- `ts-node-one` – uses `../test1.json`
- `ts-node-two` – uses `../test2.json`

On Windows you can either:

- Set `ANCHOR_WALLET` manually (as shown above) and run `ts-node ./cli/script.ts`, or
- Adapt the scripts to use a Windows‑friendly environment tool such as `cross-env`.

---

## Running the CLI

From the `p2e/` directory:

```bash
cd p2e
```

Ensure your environment variables are configured (especially `ANCHOR_WALLET` and, optionally, `RPC_ENDPOINT`), then run the script:

```bash
npx ts-node ./cli/script.ts
```

By default, the script demonstrates `playGame` with a hard‑coded amount. You can modify `main()` in `cli/script.ts` to:

- Change the default amount,
- Call `initialize`, `enterGame`, or `claimReward` instead, or
- Wire up simple command‑line arguments (e.g. using `process.argv`) for a more flexible CLI.

---

## Customizing for Your Deployment

If you redeploy the program, you should:

1. **Update the program ID** in:
   - Rust: `programs/p2e/src/lib.rs` (`declare_id!(...)`)
   - TypeScript: `cli/types.ts` (`p2e_PROGRAM_ID`)
2. **Update Anchor configuration** in `Anchor.toml`:
   - Under `[programs.<cluster>]` set the new program ID.
   - Under `[provider]` set the appropriate `cluster` and `wallet`.
3. (Optional) Update or add CLI scripts in `p2e/package.json` to match your environment and keypair paths.

This will keep the on-chain program, Anchor workspace, and CLI in sync and make the project easier to maintain and share.

---

## Security & Mainnet Considerations

- Double‑check all **fee distributions** and percentages in the Rust program (`programs/p2e/src/lib.rs` and related modules).
- Never commit real **private keys** or production keypair JSON files to version control.
- Use separate wallets and RPC endpoints for **localnet/devnet** testing vs **mainnet** usage.

With the above setup and documentation, this project should be easier to understand, configure, and operate in a professional environment.