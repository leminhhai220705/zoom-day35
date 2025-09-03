const AllTasks = (props) => {
  const { tasks, setTasks } = props;

  return (
    <ul className="pt-4">
      {tasks.map((task, index) => (
        <li key={index} className="pt-4 flex items-center">
          <span className={`${task.isCompleted ? "" : "line-through"}`}>{task.title}</span>

          <button
            className={`ml-2 px-2 py-1 rounded border ${
              task.isCompleted ? "border-green-500 text-green-500" : "border-green-500 text-green-500"
            } bg-transparent cursor-pointer outline-none`}
            onClick={() => {
              const newTasks = [...tasks];
              newTasks[index].isCompleted = !newTasks[index].isCompleted;
              setTasks(newTasks);
            }}
          >
            Mark to {task.isCompleted ? "Uncompleted" : "Completed"}
          </button>

          <button
            className="ml-2 px-2 py-1 rounded border border-red-500 text-red-500 bg-transparent cursor-pointer outline-none"
            onClick={() => {
              const newTasks = [...tasks];
              newTasks.splice(index, 1);
              setTasks(newTasks);
            }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default AllTasks;
