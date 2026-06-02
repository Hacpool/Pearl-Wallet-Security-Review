# Pearl Wallet Security Review

<p align="center">
  <img src="assets/pearlresearch.jpg" alt="Pearl Wallet logo" width="128">
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/pearl-wallet/hoagjpnikohppplfmgifdlgiblpohojk?authuser=0&hl=tr">Install Pearl Wallet on Chrome Web Store</a>
</p>

This repository is a public security-review disclosure package for Pearl Wallet.

It is intentionally not a full, buildable wallet source repository. The goal is to let users and independent reviewers inspect the wallet security model, Chrome permissions, cryptographic storage approach, transaction fee policy, and release package fingerprints without publishing private infrastructure, backend deployment material, signing secrets, or a directly reusable full wallet implementation.

## Production Wallet

- Chrome Web Store extension ID: `hoagjpnikohppplfmgifdlgiblpohojk`
- Chrome Web Store URL: `https://chromewebstore.google.com/detail/pearl-wallet/hoagjpnikohppplfmgifdlgiblpohojk?authuser=0&hl=tr`
- Current reviewed version: `0.1.5`
- Privacy Policy: `https://api.hacdstore.info/privacy-policy`
- Pearl explorer host permission: `https://blockbook.pearlresearch.ai/*`

## What Is Included

- Production manifest and permission rationale
- Content Security Policy summary
- Vault encryption and unlock-throttle excerpt
- PEARL transfer and platform fee excerpt
- Release package SHA-256 fingerprints
- Security review notes and responsible disclosure policy

## What Is Not Included

- Full buildable application source code
- Backend service source code
- Deployment scripts or server configuration
- Hot-wallet keys, private keys, seeds, mnemonics, or RPC passwords
- Any secret operational material

## Review Focus

Reviewers should focus on:

- Whether the extension requests minimal Chrome permissions
- Whether wallet secrets are encrypted locally
- Whether the Content Security Policy blocks remote code execution
- Whether the PEARL platform fee is visible and deterministic
- Whether the release package fingerprints match the submitted production package

See:

- [Security Model](docs/SECURITY_MODEL.md)
- [Permissions And CSP](docs/PERMISSIONS_AND_CSP.md)
- [Vault Encryption](docs/VAULT_ENCRYPTION.md)
- [PEARL Transfers And Fees](docs/PEARL_TRANSFERS_AND_FEES.md)
- [Release Hashes](docs/RELEASE_HASHES.md)
- [Reviewer Guide](docs/REVIEWER_GUIDE.md)
- [Responsible Disclosure](SECURITY.md)

## Important Note

Chrome extensions are client-side software. Users can inspect the installed production bundle from Chrome after installation. This repository provides a cleaner review package and documentation, but it does not grant an open-source license to copy, clone, modify, or redistribute Pearl Wallet.
