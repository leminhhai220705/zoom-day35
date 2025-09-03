import { useState, useRef } from "react";
import AllTasks from "./AllTasks";

const Todo = () => {
  const initialTasks = [];
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState(initialTasks);
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  const handleAddTask = () => {
    if (!newTask) return;
    const newTasksUpdated = [...tasks];
    const task = {
      title: newTask.trim(),
      isCompleted: true,
    };
    newTasksUpdated.unshift(task);
    setTasks(newTasksUpdated);
    setNewTask("");
    setTimeout(() => {
      handleFocus();
    });
  };

  return (
    <div className="px-5 py-2">
      <h1 className="text-2xl font-semibold mb-2">TodoList</h1>

      <div className="mb-3">
        <label className="cursor-pointer mr-2" htmlFor="input">
          Enter the name's task:
        </label>
        <input
          id="input"
          type="text"
          ref={inputRef}
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
          className="border border-gray-300 rounded px-2 py-1 outline-none"
        />
        <button
          onClick={handleAddTask}
          className="ml-2 px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600 transition-colors"
        >
          Add
        </button>
      </div>

      <div className="mb-4">
        <span className="text-blue-500 px-1">Total: {tasks.length}</span>
        <span className="text-green-500 px-1">Completed: {tasks.filter((task) => task.isCompleted).length}</span>
        <span className="text-red-500 px-1">Rest: {tasks.filter((task) => !task.isCompleted).length}</span>
      </div>

      {tasks.length ? (
        <AllTasks tasks={tasks} setTasks={setTasks} />
      ) : (
        <span className="mt-2 text-gray-700 italic inline-block">
          Opps, have not detected any tasks so far! let's add one ^^
        </span>
      )}
    </div>
  );
};

export default Todo;
