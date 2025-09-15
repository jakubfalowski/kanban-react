import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useTasks } from "../hooks/useTasks";

beforeEach(() => {
  let store: Record<string, string> = {};
  vi.spyOn(window.localStorage.__proto__, "getItem").mockImplementation((k: string) => store[k] ?? null);
  vi.spyOn(window.localStorage.__proto__, "setItem").mockImplementation((k: string, v: string) => { store[k] = v; });
});

describe("useTasks", () => {
  it("creates, moves and deletes", () => {
    const { result } = renderHook(() => useTasks());
    act(() => result.current.createTask({ title: "T", status: "backlog", priority: "low", tags: [], description: "" }));
    expect(result.current.columns.backlog.some(t => t.title === "T")).toBe(true);

    const id = result.current.columns.backlog.find(t => t.title === "T")!.id;
    act(() => result.current.moveTask(id, "done"));
    expect(result.current.columns.done.some(t => t.id === id)).toBe(true);

    act(() => result.current.removeTask(id));
    expect(result.current.columns.done.some(t => t.id === id)).toBe(false);
  });
});
