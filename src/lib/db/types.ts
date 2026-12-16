/** Minimal query interface: Neon in production, PGlite in tests. */
export type Db = {
  query<T = Record<string, unknown>>(text: string, params?: unknown[]): Promise<T[]>;
};
