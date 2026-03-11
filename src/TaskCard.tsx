import { motion } from "framer-motion";

interface Props {
  title: string;
  done: boolean;
  onToggle: () => void;
  onDelete: () => void;
}

function TaskCard({ title, done, onToggle, onDelete }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="flex items-center gap-3 bg-zinc-800 rounded-lg px-4 py-3 group"
    >
      {/* Чекбокс */}
      <button
        onClick={onToggle}
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors ${
          done
            ? "bg-emerald-500 border-emerald-500"
            : "border-zinc-600 hover:border-zinc-400"
        }`}
      />

      {/* Текст */}
      <span
        onClick={onToggle}
        className={`flex-1 text-sm cursor-pointer transition-colors ${
          done ? "line-through text-zinc-500" : "text-zinc-100"
        }`}
      >
        {title}
      </span>

      {/* Видалити */}
      <button
        onClick={onDelete}
        className="text-zinc-600 hover:text-red-400 transition-colors 
                  opacity-0 group-hover:opacity-100 text-lg leading-none"
      >
        ×
      </button>
    </motion.div>
  );
}

export default TaskCard;
