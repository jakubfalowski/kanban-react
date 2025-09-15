import { describe, it, expect } from "vitest";
import * as S from "../services/tasks";

const t = (overrides = {}) => ({
  id: "1",
  title: "A",
  status: "backlog" as const,
  priority: "medium" as const,
  tags: [],
  description: "",
  createdAt: "2024-01-01T00:00:00.000Z",
  ...overrides,
});

describe("services/tasks", () => {
  it("creates task with id and createdAt", () => {
    const task = S.create({ title: "X", status: "backlog", priority: "low", tags: [], description: "" });
    expect(task.id).toBeTypeOf("string");
    expect(new Date(task.createdAt).toString()).not.toBe("Invalid Date");
  });

  it("updates task partially", () => {
    const out = S.update([t()], "1", { title: "B" });
    expect(out[0].title).toBe("B");
  });

  it("removes task", () => {
    const out = S.remove([t(), t({ id: "2" })], "1");
    expect(out.map(x => x.id)).toEqual(["2"]);
  });

  it("moves task between columns", () => {
    const out = S.moveTo([t()], "1", "done");
    expect(out[0].status).toBe("done");
  });
});
