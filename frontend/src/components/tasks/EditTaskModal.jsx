import { useState } from "react";
import { updateTask } from "../../services/taskService";

const EditTaskModal = ({ task, closeModal, refreshTasks }) => {

    const [title, setTitle] = useState(task.title);

    const [description, setDescription] = useState(task.description);

    const [priority, setPriority] = useState(task.priority);

    const [status, setStatus] = useState(task.status);

    const [dueDate, setDueDate] = useState(
        task.dueDate?.substring(0, 10)
    );

    const submitHandler = async (e) => {

        e.preventDefault();

        try {

            await updateTask(task._id, {

                title,
                description,
                priority,
                status,
                dueDate

            });

            refreshTasks();

            closeModal();

        }

        catch {

            alert("Unable to update task");

        }

    };

    return (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

            <div className="bg-white w-[600px] rounded-xl p-8">

                <h1 className="text-3xl font-bold mb-6">

                    Edit Task

                </h1>

                <form onSubmit={submitHandler}>

                    <input

                        className="border p-3 rounded w-full mb-4"

                        value={title}

                        onChange={(e)=>setTitle(e.target.value)}

                    />

                    <textarea

                        rows="4"

                        className="border p-3 rounded w-full mb-4"

                        value={description}

                        onChange={(e)=>setDescription(e.target.value)}

                    />

                    <select

                        className="border p-3 rounded w-full mb-4"

                        value={priority}

                        onChange={(e)=>setPriority(e.target.value)}

                    >

                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Urgent</option>

                    </select>

                    <select

                        className="border p-3 rounded w-full mb-4"

                        value={status}

                        onChange={(e)=>setStatus(e.target.value)}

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

                        onChange={(e)=>setDueDate(e.target.value)}

                    />

                    <div className="flex justify-end gap-4">

                        <button

                            type="button"

                            onClick={closeModal}

                            className="bg-gray-300 px-5 py-3 rounded"

                        >

                            Cancel

                        </button>

                        <button

                            className="bg-blue-600 text-white px-5 py-3 rounded"

                        >

                            Update Task

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default EditTaskModal;