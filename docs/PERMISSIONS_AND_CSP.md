# Permissions And Content Security Policy

## Chrome Permissions

Pearl Wallet requests:

```json
["storage"]
```

The `storage` permission is used for:

- Encrypted local wallet vault
- Wallet preferences
- Unlock lockout counters
- Non-secret local settings

## Host Permissions

Pearl Wallet requests only:

```text
https://blockbook.pearlresearch.ai/*
```

This is used to:

- Read PEARL balances
- Read UTXOs
- Read transaction history
- Broadcast locally signed PEARL transactions

No market API host permission is requested in the wallet-only build.

## Content Security Policy

The production extension pages use this CSP:

```text
default-src 'self';
script-src 'self';
style-src 'self';
img-src 'self' data:;
connect-src https://blockbook.pearlresearch.ai;
object-src 'none';
base-uri 'none';
frame-ancestors 'none';
```

Security impact:

- No remote scripts
- No inline script execution
- No `eval`
- No object embedding
- No framing by external pages
- Network connections restricted to the Pearl explorer

