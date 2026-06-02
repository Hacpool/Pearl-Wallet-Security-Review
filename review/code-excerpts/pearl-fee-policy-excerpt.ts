/**
 * Non-buildable security-review excerpt.
 * This excerpt documents the production PEARL platform fee policy.
 */

const COIN = 100000000n;

export const PEARL_PLATFORM_FEE_ADDRESS =
  'prl1p7p2mfddnryy0g2uflsudqy4dwt25nrl05fc73dzd88lw6qccr76s3tcax6';

const PLATFORM_FEE_NUMERATOR = 1n;
const PLATFORM_FEE_DENOMINATOR = 100000n;
const PLATFORM_FEE_MAX_ATOMS = 10n * COIN;

/**
 * Fee rate:
 * - 1 / 100000 = 0.001%
 * - 10,000 PEARL send amount -> 0.1 PEARL platform fee
 * - Maximum platform fee = 10 PEARL
 */
export function calculatePlatformFeeAtoms(sendValueAtoms: bigint): bigint {
  const fee = (sendValueAtoms * PLATFORM_FEE_NUMERATOR) / PLATFORM_FEE_DENOMINATOR;
  if (fee < 1000n) return 0n;
  return fee > PLATFORM_FEE_MAX_ATOMS ? PLATFORM_FEE_MAX_ATOMS : fee;
}

/**
 * Production behavior summary:
 * - The platform fee is shown before confirmation.
 * - The fee is inserted as a normal PEARL transaction output.
 * - The wallet signs locally and broadcasts the signed raw transaction.
 */

