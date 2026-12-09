/**
 * AUROS uses a single medium-weight geometric face — the old Cooper
 * "fun" font is retired, so this renders plain runs. Kept as a
 * passthrough so call sites stay untouched.
 */
export function Fun({ children }: { children: string }) {
  return <>{children}</>;
}
