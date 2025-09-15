import { DragEventHandler } from "react";
import { Task } from "../types";
type Props = {
  task: Task;
  onEdit: (id: string, p: Partial<Task>) => void;
  onDelete: (id: string) => void;
};
export function TaskCard({ task, onDelete }: Props) {
  const onDragStart: DragEventHandler<HTMLDivElement> = (e) => {
    e.dataTransfer.setData("application/json", JSON.stringify({ id: task.id }));
  };
  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="bg-slate-800 p-3 rounded shadow"
    >
      <div className="flex justify-between">
        <span>{task.title}</span>
        <button onClick={() => onDelete(task.id)}>🗑</button>
      </div>
      <div className="text-xs text-slate-400">{task.priority}</div>
    </div>
  );
}
