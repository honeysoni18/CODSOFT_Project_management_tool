
import { useState } from "react";
import { updateProject } from "../../services/projectService";

const EditProjectModal = ({
    project,
    closeModal,
    refreshProjects,
}) => {

    const [title, setTitle] = useState(project.title);
    const [description, setDescription] = useState(project.description);
    const [priority, setPriority] = useState(project.priority);
    const [deadline, setDeadline] = useState(
        project.deadline?.substring(0,10)
    );

    const submitHandler = async (e) => {

        e.preventDefault();

        try {

            await updateProject(project._id, {

                title,
                description,
                priority,
                deadline

            });

            refreshProjects();

            closeModal();

        }

        catch(err){

            alert("Unable to update project");

        }

    };

    return (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

            <div className="bg-white rounded-xl p-8 w-[550px]">

                <h1 className="text-3xl font-bold mb-6">

                    Edit Project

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

                    </select>

                    <input

                        type="date"

                        className="border p-3 rounded w-full mb-5"

                        value={deadline}

                        onChange={(e)=>setDeadline(e.target.value)}

                    />

                    <div className="flex justify-end gap-3">

                        <button

                            type="button"

                            onClick={closeModal}

                            className="bg-gray-300 px-5 py-2 rounded"

                        >

                            Cancel

                        </button>

                        <button

                            className="bg-blue-600 text-white px-5 py-2 rounded"

                        >

                            Update

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default EditProjectModal;