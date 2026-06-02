# Reviewer Guide

This repository is designed for public security review without exposing the complete buildable wallet source.

## Suggested Checks

1. Review [manifest.production.json](../review/manifest.production.json).
2. Confirm the extension uses only the `storage` Chrome permission.
3. Confirm the only host permission is `https://blockbook.pearlresearch.ai/*`.
4. Review the CSP in [Permissions And CSP](PERMISSIONS_AND_CSP.md).
5. Review the vault parameters in [Vault Encryption](VAULT_ENCRYPTION.md).
6. Review the platform fee policy in [PEARL Transfers And Fees](PEARL_TRANSFERS_AND_FEES.md).
7. Compare release fingerprints in [Release Hashes](RELEASE_HASHES.md).

## How To Inspect The Installed Extension

Advanced users can inspect their locally installed Chrome extension files:

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Find Pearl Wallet and note its extension ID.
4. Inspect the installed extension files from the Chrome profile extension directory.
5. Confirm that no remote-code host or market API host permission appears in the manifest.

## What A Finding Should Include

- Affected version
- Reproduction steps
- Expected behavior
- Actual behavior
- Security impact
- Suggested mitigation, if known

Please avoid posting exploit details publicly before the issue is reviewed.

