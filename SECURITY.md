# Security Policy

## Reporting A Vulnerability

Please report security issues privately before publishing details.

Include:

- A clear description of the issue
- Steps to reproduce
- Affected version
- Impact assessment
- Any relevant screenshots, transaction IDs, or proof-of-concept notes

Do not include real recovery phrases, private keys, or passwords in reports.

## Scope

In scope:

- Chrome extension permission model
- Local vault encryption and unlock behavior
- PEARL transaction construction and fee logic
- Content Security Policy
- Privacy-policy consistency
- Release package fingerprint mismatch

Out of scope:

- Social engineering
- Denial of service against third-party infrastructure
- Issues requiring stolen recovery phrases, stolen private keys, or physical compromise of the user device
- Pearl network consensus, explorer, or node implementation bugs outside Pearl Wallet

## Safe Testing Rules

- Use small amounts only.
- Never test with someone else's wallet or funds.
- Do not attempt to drain, freeze, or disrupt real user balances.
- Do not publish exploit details before a fix is available.

