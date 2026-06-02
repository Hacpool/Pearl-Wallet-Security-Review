# Security Model

Pearl Wallet is a non-custodial browser wallet.

## Core Principles

- Recovery phrases and private keys are generated and used locally in the browser.
- The extension does not send recovery phrases, private keys, or vault passwords to Pearl Wallet servers.
- Wallet data is stored in an encrypted local browser vault.
- PEARL transactions are signed locally before being broadcast.
- The wallet-only production build does not include the previous market/USDT backend flow.

## Trust Boundaries

User device:

- Holds the encrypted vault.
- Performs unlock, address derivation, signing, QR rendering, and clipboard actions.

Pearl explorer:

- Provides public balance, UTXO, transaction history, and transaction broadcast access.
- Does not receive the recovery phrase or private key.

Chrome extension environment:

- Uses Manifest V3.
- Uses only the `storage` permission.
- Uses a strict extension-page Content Security Policy.

## Known User Responsibilities

- Keep the recovery phrase offline.
- Use a strong vault password.
- Avoid installing untrusted extensions.
- Test with small amounts before large transfers.
- Verify recipient addresses carefully.

