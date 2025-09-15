import { useCallback, useEffect, useMemo, useState } from "react";
import type { Task, Status } from "../types";
import * as S from "../services/tasks";
import { load, save } from "../lib/storage";
import { DEFAULT_TASKS } from "../constants";

const STORAGE_KEY = "kanban";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => load<Task[]>(DEFAULT_TASKS));

  useEffect(() => {
    save<Task[]>(tasks);
  }, [tasks]);

  const createTask = useCallback((d: Omit<Task, "id" | "createdAt">) => {
    setTasks(prev => [S.create(d), ...prev]);
  }, []);

  const updateTask = useCallback((id: string, p: Partial<Task>) => {
    setTasks(prev => S.update(prev, id, p));
  }, []);

  const removeTask = useCallback((id: string) => {
    setTasks(prev => S.remove(prev, id));
  }, []);

  const moveTask = useCallback((id: string, status: Status) => {
    setTasks(prev => S.moveTo(prev, id, status));
  }, []);

  const columns = useMemo(() => ({
    backlog: tasks.filter(t => t.status === "backlog"),
    inProgress: tasks.filter(t => t.status === "inProgress"),
    review: tasks.filter(t => t.status === "review"),
    done: tasks.filter(t => t.status === "done"),
  }), [tasks]);

  return { tasks, columns, createTask, updateTask, removeTask, moveTask };
}
