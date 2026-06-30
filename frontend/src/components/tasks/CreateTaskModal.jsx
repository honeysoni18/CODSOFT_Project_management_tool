import { useEffect, useState } from "react";
import { createTask } from "../../services/taskService";
import { getProjects } from "../../services/projectService";
import { successToast, errorToast } from "../../utils/toast";
import { getUsers } from "../../services/userService";

const CreateTaskModal = ({ closeModal, refreshTasks }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Todo");
  const [dueDate, setDueDate] = useState("");
  const [project, setProject] = useState("");

  const [projects, setProjects] = useState([]);

  const [users, setUsers] = useState([]);
  const [assignedTo, setAssignedTo] = useState("");

  useEffect(() => {
    loadProjects();
    loadUsers();
}, []);

const loadUsers = async () => {

    try {

        const data = await getUsers();

        setUsers(data);

    } catch (error) {

        console.log(error);

    }

};

  const loadProjects = async () => {
    const data = await getProjects();

    setProjects(data);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await createTask({

    title,
    description,
    priority,
    status,
    dueDate,
    project,
    assignedTo

});

      refreshTasks();

      closeModal();

      successToast("Task Created Successfully");
    } catch (err) {
      errorToast("Unable to create task");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-8 w-[600px]">
        <h1 className="text-3xl font-bold mb-6">Create Task</h1>

        <form onSubmit={submitHandler}>
          <input
            className="border p-3 rounded w-full mb-4"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            rows="4"
            className="border p-3 rounded w-full mb-4"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="border p-3 rounded w-full mb-4"
            value={project}
            onChange={(e) => setProject(e.target.value)}
          >
            <option value="">Select Project</option>

            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.title}
              </option>
            ))}
          </select>

          <select
    className="border p-3 rounded w-full mb-4"
    value={assignedTo}
    onChange={(e) => setAssignedTo(e.target.value)}
>
    <option value="">Assign To</option>

    {users.map((user) => (

        <option
            key={user._id}
            value={user._id}
        >
            {user.name}
        </option>

    ))}

</select>

          <select
            className="border p-3 rounded w-full mb-4"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Urgent</option>
          </select>

          <select
            className="border p-3 rounded w-full mb-4"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Todo</option>
            <option>In Progress</option>
            <option>Review</option>
            <option>Completed</option>
          </select>

          <input
            type="date"
            className="border p-3 rounded w-full mb-6"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <div className="flex justify-end gap-4">
            <button
              type="button"
              className="bg-gray-300 px-5 py-3 rounded"
              onClick={closeModal}
            >
              Cancel
            </button>

            <button className="bg-blue-600 text-white px-5 py-3 rounded">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;
