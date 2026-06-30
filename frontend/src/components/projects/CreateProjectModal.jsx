import { useState } from "react";
import { createProject } from "../../services/projectService";
import { successToast, errorToast } from "../../utils/toast";

const CreateProjectModal = ({ closeModal, refreshProjects }) => {
  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [priority, setPriority] = useState("Medium");

  const [deadline, setDeadline] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await createProject({
        title,

        description,

        priority,

        deadline,
      });

      successToast("Project Created Successfully");

      refreshProjects();

      closeModal();
    } catch (err) {
      errorToast(err.response?.data?.message || "Failed to create project");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-[550px] p-8">
        <h1 className="text-3xl font-bold mb-6">Create Project</h1>

        <form onSubmit={submitHandler}>
          <input
            className="border w-full p-3 rounded mb-4"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="border w-full p-3 rounded mb-4"
            rows="4"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="border w-full p-3 rounded mb-4"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>

            <option>Medium</option>

            <option>High</option>
          </select>

          <input
            type="date"
            className="border w-full p-3 rounded mb-6"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />

          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={closeModal}
              className="px-5 py-3 rounded bg-gray-300"
            >
              Cancel
            </button>

            <button className="px-5 py-3 rounded bg-blue-600 text-white">
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;
