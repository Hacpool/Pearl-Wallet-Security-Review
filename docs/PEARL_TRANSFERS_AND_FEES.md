# PEARL Transfers And Fees

Pearl Wallet signs PEARL transactions locally and broadcasts the signed raw transaction to the Pearl explorer.

## Platform Fee

The wallet includes a visible platform fee before sending.

Current policy:

- Rate: `0.001%`
- Example: `10,000 PEARL -> 0.1 PEARL`
- Maximum platform fee: `10 PEARL`
- Fee recipient address: `prl1p7p2mfddnryy0g2uflsudqy4dwt25nrl05fc73dzd88lw6qccr76s3tcax6`

The platform fee is included as a deterministic transaction output. It is not charged secretly after broadcast.

## Network Fee

The network fee is estimated from the selected confirmed UTXOs and transaction output count. The final transaction debit includes:

- Send amount
- Platform fee
- Pearl network fee

## Excerpt

See [pearl-fee-policy-excerpt.ts](../review/code-excerpts/pearl-fee-policy-excerpt.ts).

