# Vault Encryption

Pearl Wallet stores wallet material in an encrypted local browser vault.

## Current Parameters

- Encryption: AES-256-GCM via Web Crypto API
- KDF: PBKDF2-SHA256
- PBKDF2 iterations: `600000`
- Salt: random 16 bytes per vault encryption
- IV: random 12 bytes per encryption
- Vault storage: Chrome local storage, encrypted payload only
- Unlock throttle: local failed-attempt counter with exponential delay after repeated failures

## Plaintext Handling

The recovery phrase must exist briefly in memory while:

- Creating/importing a wallet
- Deriving addresses
- Signing a transaction
- Revealing the recovery phrase after password confirmation

Mitigations:

- Recovery phrase is not sent to Pearl Wallet servers.
- Private key byte arrays used during signing are zeroed after signing where possible.
- Recovery phrase reveal auto-hides.
- Clipboard copy is cleared after a short delay when possible.

JavaScript strings cannot be reliably zeroed in memory. This is a browser-runtime limitation and one reason users should avoid untrusted extensions and compromised devices.

## Excerpt

See [vault-crypto-excerpt.ts](../review/code-excerpts/vault-crypto-excerpt.ts).

