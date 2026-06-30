import { useState } from "react";
import {
    CalendarDays,
    Pencil,
    Trash2
} from "lucide-react";

import EditProjectModal from "./EditProjectModal";

import {
    deleteProject
} from "../../services/projectService";

const ProjectCard = ({ project, refreshProjects }) => {

    const [showEdit, setShowEdit] = useState(false);

    const removeProject = async () => {

        if(!window.confirm("Delete this project?")) return;

        await deleteProject(project._id);

        refreshProjects();

    };

    return (

        <>

        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">

            <div className="flex justify-between">

                <h2 className="text-2xl font-bold">

                    {project.title}

                </h2>

                <div className="flex gap-2">

                    <button

                        onClick={()=>setShowEdit(true)}

                    >

                        <Pencil size={18}/>

                    </button>

                    <button

                        onClick={removeProject}

                    >

                        <Trash2
                            size={18}
                            color="red"
                        />

                    </button>

                </div>

            </div>

            <p className="text-gray-500 mt-3">

                {project.description}

            </p>

            <div className="mt-5">

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">

                    {project.priority}

                </span>

            </div>

            <div className="flex items-center gap-2 mt-5">

                <CalendarDays size={18}/>

                {new Date(project.deadline).toLocaleDateString()}

            </div>

        </div>

        {

            showEdit &&

            <EditProjectModal

                project={project}

                closeModal={()=>setShowEdit(false)}

                refreshProjects={refreshProjects}

            />

        }

        </>

    );

};

export default ProjectCard;