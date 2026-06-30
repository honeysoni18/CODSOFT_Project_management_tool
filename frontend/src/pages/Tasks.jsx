import { useEffect, useState } from "react";

import { getTasks, updateStatus } from "../services/taskService";

import KanbanBoard from "../components/tasks/KanbanBoard";
import CreateTaskModal from "../components/tasks/CreateTaskModal";
import SearchBar from "../components/common/SearchBar";

const Tasks = () => {
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);

    try {
      const data = await getTasks();

      setTasks(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (id, status) => {
    await updateStatus(id, status);

    loadTasks();
  };

  if (loading) {
    return <div className="text-center mt-20 text-3xl">Loading Tasks...</div>;
  }

  return (
    <div>
      <div className="flex justify-between mb-8">
        <h1 className="text-4xl font-bold">Task Board</h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-5 py-3 rounded"
        >
          + Create Task
        </button>
      </div>

      <div className="mb-6">
        <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <KanbanBoard
        tasks={tasks.filter((task) =>
          task.title.toLowerCase().includes(search.toLowerCase()),
        )}
        onStatusChange={changeStatus}
      />

      {showModal && (
        <CreateTaskModal
          refreshTasks={loadTasks}
          closeModal={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default Tasks;
