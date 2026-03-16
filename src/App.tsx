import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
// import { AnimatePresence } from "framer-motion";
import MainScreen from "./pages/MainScreen";
import PomodoroScreen from "./pages/PomodoroScreen";
import ListsScreen from "./pages/ListsScreen";
import BlockingScreen from "./pages/BlockingScreen";
//import TaskCard from "./TaskCard";
//import { label } from "framer-motion/client";

// bg-zinc-700 hover:bg-zinc-600 text-white 
// px-4 py-2 rounded-lg text-sm transition-colors mt-4 w-full
// flex-1 bg-zinc-800 text-white placeholder-zinc-500 
// rounded-lg px-4 py-2 text-sm outline-none 
// focus:ring-2 focus:ring-zinc-600
// text-2xl font-bold text-white
// text-sm
function Sidebar() {
  const location = useLocation()
  const Screens = [
    {to: '/Pomodoro' , label: 'Pomadoro'},
    {to: '/' , label: 'Main'},
    {to: '/Lists' , label: 'lists'},
    {to: '/Blocking' , label: 'Blocking'},
  ]

  return (
    <div className="bg-neutral-900 border border-neutral-800 font-semibold px-1 py-1 rounded-full flex gap-2 mb-6">
      {Screens.map(link =>(
        <Link
          key={link.to}
          to={link.to}
          className={`px-1 py-1 rounded-full transition-colors flex-1 text-center ${
                    location.pathname === link.to
                    ? 'bg-cyan-950 text-cyan-400'
                    : 'text-neutral-500 hover:text-white  hover:bg-neutral-800'}`}>
          {link.label}
        </Link>
      ))}
    </div>
  )
}
function Layout(){
  return (
    <div className="min-h-screen bg-[#0f1117] px-4 py-4">
      <div className="max-w-md mx-auto">
        <Routes>
          <Route path="/" element={<MainScreen />} />
          <Route path="/Pomodoro" element={<PomodoroScreen />} />
          <Route path="/Lists" element={<ListsScreen />} />
          <Route path="Blocking" element={<BlockingScreen />} />
        </Routes>
      </div>
      <div className="fixed inset-x-0 bottom-0 max-w-md mx-auto">
          <Sidebar />
      </div>
    </div>
  )
}


function App(){
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}


// import {
//   isPermissionGranted,
//   requestPermission,
//   sendNotification,
// } from "@tauri-apps/plugin-notification";


// async function testNotification() {
//   let permissionGranted = await isPermissionGranted();
//   if (!permissionGranted) {
//     const permission = await requestPermission();
//     permissionGranted = permission === "granted";
//   }
//   if (permissionGranted) {
//     sendNotification({ title: "Monkey Mind", body: "Час зробити задачу!" });
//   }
// }

// interface Task {
//   id: number;
//   title: string;
//   done: boolean;
// }

// const initialTasks: Task[] = [
//   { id: 1, title: "Випити воду", done: false },
//   { id: 2, title: "Зробити Pomodoro", done: false },
//   { id: 3, title: "Перевірити пошту", done: false },
// ];

// function App() {
//   const [tasks, setTasks] = useState<Task[]>(initialTasks);
//   const [input, setInput] = useState("");
//   const [screen, setScreen] = useState<Task[]>(initialTasks)

//   function addTask() {
//     if (input.trim() === "") return;
//     setTasks([...tasks, { id: Date.now(), title: input, done: false }]);
//     setInput("");
//   }

//   function deleteTask(id: number) {
//     setTasks(tasks.filter((task) => task.id !== id));
//   }

//   function toggleTask(id: number) {
//     setTasks(
//       tasks.map((task) =>
//         task.id === id ? { ...task, done: !task.done } : task,
//       ),
//     );
//   }



//   const doneCount = tasks.filter((task) => task.done).length;
  
//   return (
//     <div className="min-h-screen bg-[#0f1117] px-4 py-10">
//       <div className="max-w-md mx-auto">
//         {/* Заголовок */}
//         <div className="mb-8">
//           <h1 className="text-2xl font-bold text-white mb-1">Monkey mind</h1>
//           <p className="text-sm text-zinc-500">
//             {doneCount} з {tasks.length} виконано
//           </p>
//         </div>

//         {/* Input */}
//         <div className="flex gap-2 mb-6">
//           <input
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && addTask()}
//             placeholder="Нова задача..."
//             className="flex-1 bg-zinc-800 text-white placeholder-zinc-500 
//                       rounded-lg px-4 py-2 text-sm outline-none 
//                       focus:ring-2 focus:ring-zinc-600"
//           />
//           <button
//             onClick={addTask}
//             className="bg-zinc-700 hover:bg-zinc-600 text-white 
//                       px-4 py-2 rounded-lg text-sm transition-colors"
//           >
//             Додати
//           </button>
//         </div>

//         {/* Список */}
//         <div className="flex flex-col gap-2">
//           <AnimatePresence>
//             {tasks.map((task) => (
//               <TaskCard
//                 key={task.id}
//                 title={task.title}
//                 done={task.done}
//                 onToggle={() => toggleTask(task.id)}
//                 onDelete={() => deleteTask(task.id)}
//               />
//             ))}
//           </AnimatePresence>
//         </div>

//         {/* поточна сторінка */}
//         <div>

//         </div>

//         {/* Фунціонал */}
//         <div className="flex gap-2 mb-6">
//           <button
//             onClick={() => changeScreen(0)}
//             className="bg-zinc-700 hover:bg-zinc-600 text-white 
//                       px-4 py-2 rounded-lg text-sm transition-colors mt-4 w-full"
//           >
//             Pomador
//           </button>

//           <button
//             value={2}
//             onClick={() => changeScreen(1)}
//             className="bg-zinc-700 hover:bg-zinc-600 text-white 
//                       px-4 py-2 rounded-lg text-sm transition-colors mt-4 w-full"
//           >
//             Main
//           </button>

//           <button
//             value={3}
//             onClick={() => changeScreen(2)}
//             className="bg-zinc-700 hover:bg-zinc-600 text-white 
//                       px-4 py-2 rounded-lg text-sm transition-colors mt-4 w-full"
//           >
//             Lists
//           </button>

//           <button
//             value={4}
//             onClick={() => changeScreen(3)}
//             className="bg-zinc-700 hover:bg-zinc-600 text-white 
//                       px-4 py-2 rounded-lg text-sm transition-colors mt-4 w-full"
//           >
//             Blocking
//           </button>
//         </div>
        
//         {/* Тест нотифікації */}
//         <button
//           onClick={testNotification}
//           className="bg-zinc-700 hover:bg-zinc-600 text-white 
//                     px-4 py-2 rounded-lg text-sm transition-colors w-full mt-4"
//         >
//           Тест нотифікації
//         </button>

//       </div>
//     </div>
//   );
// }

export default App