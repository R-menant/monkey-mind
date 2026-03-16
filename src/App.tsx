import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import TaskCard from "./TaskCard";
import Pomodoro from "./Pomodoro";
import MainScreen from "./MainScreen";
import Lists from "./Lists";
import Blocking from "./Blocking";


import {
  isPermissionGranted,
  requestPermission,
  sendNotification,
} from "@tauri-apps/plugin-notification";


async function testNotification() {
  let permissionGranted = await isPermissionGranted();
  if (!permissionGranted) {
    const permission = await requestPermission();
    permissionGranted = permission === "granted";
  }
  if (permissionGranted) {
    sendNotification({ title: "Monkey Mind", body: "Час зробити задачу!" });
  }
}

interface Task {
  id: number;
  title: string;
  done: boolean;
}

const initialTasks: Task[] = [
  { id: 1, title: "Випити воду", done: false },
  { id: 2, title: "Зробити Pomodoro", done: false },
  { id: 3, title: "Перевірити пошту", done: false },
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [input, setInput] = useState("");
  const [screen, setScreen] = useState<Task[]>(initialTasks)

  function addTask() {
    if (input.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), title: input, done: false }]);
    setInput("");
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleTask(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function changeScreen( page: number){
    switch(page){
      case 0: <Pomodoro /> 
      break;
      case 1: <MainScreen />
      break;
      case 2: <Lists />
      break;
      case 3: <Blocking />
    }
  }

  const doneCount = tasks.filter((task) => task.done).length;
  
  return (
    <div className="min-h-screen bg-[#0f1117] px-4 py-10">
      <div className="max-w-md mx-auto">
        {/* Заголовок */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-1">Monkey mind</h1>
          <p className="text-sm text-zinc-500">
            {doneCount} з {tasks.length} виконано
          </p>
        </div>

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Нова задача..."
            className="flex-1 bg-zinc-800 text-white placeholder-zinc-500 
                      rounded-lg px-4 py-2 text-sm outline-none 
                      focus:ring-2 focus:ring-zinc-600"
          />
          <button
            onClick={addTask}
            className="bg-zinc-700 hover:bg-zinc-600 text-white 
                      px-4 py-2 rounded-lg text-sm transition-colors"
          >
            Додати
          </button>
        </div>

        {/* Список */}
        <div className="flex flex-col gap-2">
          <AnimatePresence>
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                title={task.title}
                done={task.done}
                onToggle={() => toggleTask(task.id)}
                onDelete={() => deleteTask(task.id)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* поточна сторінка */}
        <div>

        </div>

        {/* Фунціонал */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => changeScreen(0)}
            className="bg-zinc-700 hover:bg-zinc-600 text-white 
                      px-4 py-2 rounded-lg text-sm transition-colors mt-4 w-full"
          >
            Pomador
          </button>

          <button
            value={2}
            onClick={() => changeScreen(1)}
            className="bg-zinc-700 hover:bg-zinc-600 text-white 
                      px-4 py-2 rounded-lg text-sm transition-colors mt-4 w-full"
          >
            Main
          </button>

          <button
            value={3}
            onClick={() => changeScreen(2)}
            className="bg-zinc-700 hover:bg-zinc-600 text-white 
                      px-4 py-2 rounded-lg text-sm transition-colors mt-4 w-full"
          >
            Lists
          </button>

          <button
            value={4}
            onClick={() => changeScreen(3)}
            className="bg-zinc-700 hover:bg-zinc-600 text-white 
                      px-4 py-2 rounded-lg text-sm transition-colors mt-4 w-full"
          >
            Blocking
          </button>
        </div>
        
        {/* Тест нотифікації */}
        <button
          onClick={testNotification}
          className="bg-zinc-700 hover:bg-zinc-600 text-white 
                    px-4 py-2 rounded-lg text-sm transition-colors w-full mt-4"
        >
          Тест нотифікації
        </button>

      </div>
    </div>
  );
}

export default App;