import { EventEmitter } from "node:events";
import type { Pool } from "pg";
import { describe, expect, it, vi } from "vitest";
import { CommitOutcomeUnknownError, inTransaction } from "../src/database.js";

function clientFixture() {
  const query = vi.fn<(sql: string) => Promise<void>>().mockResolvedValue(undefined);
  const release = vi.fn();
  const client = Object.assign(new EventEmitter(), { query, release });
  const pool = { connect: async () => client } as unknown as Pool;
  return { pool, query, release };
}

describe("database transactions", () => {
  it("returns the result only after the commit is confirmed", async () => {
    const { pool, query, release } = clientFixture();
    await expect(inTransaction(pool, async () => "record")).resolves.toBe("record");
    expect(query.mock.calls).toEqual([["BEGIN"], ["COMMIT"]]);
    expect(release).toHaveBeenCalledWith(false);
  });

  it("discards the connection and does not replay an uncertain commit", async () => {
    const { pool, query, release } = clientFixture();
    query.mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error("connection lost"));
    const work = vi.fn(async () => "record");
    await expect(inTransaction(pool, work)).rejects.toBeInstanceOf(CommitOutcomeUnknownError);
    expect(work).toHaveBeenCalledTimes(1);
    expect(query.mock.calls).toEqual([["BEGIN"], ["COMMIT"]]);
    expect(release).toHaveBeenCalledWith(true);
  });

  it("preserves the original failure when rollback is also interrupted", async () => {
    const { pool, query, release } = clientFixture();
    query.mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error("rollback lost"));
    const original = new Error("connection closed during write");
    await expect(inTransaction(pool, async () => { throw original; })).rejects.toBe(original);
    expect(query.mock.calls).toEqual([["BEGIN"], ["ROLLBACK"]]);
    expect(release).toHaveBeenCalledWith(true);
  });
});
