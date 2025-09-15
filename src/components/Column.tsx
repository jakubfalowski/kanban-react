import { Task, Status } from "../types";
import { TaskCard } from "./TaskCard";
type Props = {
  id: Status;
  title: string;
  tasks: Task[];
  onDropTask: (id: string) => void;
  onEdit: (id: string, p: Partial<Task>) => void;
  onDelete: (id: string) => void;
};
export function Column({ id, title, tasks, onDropTask, onDelete }: Props) {
  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    try {
      const d = JSON.parse(e.dataTransfer.getData("application/json")) as {
        id: string;
      };
      if (d.id) onDropTask(d.id);
    } catch {}
  };
  return (
    <section
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      className="bg-slate-900 p-2 rounded min-h-[200px] flex flex-col gap-2"
    >
      <h2 className="font-semibold">{title}</h2>
      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} onEdit={() => {}} onDelete={onDelete} />
      ))}
      {tasks.length === 0 && (
        <div className="text-xs text-slate-500">Upuść zadanie tutaj</div>
      )}
    </section>
  );
}
