import {
Calendar,
User,
Trash2,
Pencil
} from "lucide-react";
import { deleteTask } from "../../services/taskService";
import { useState } from "react";

import EditTaskModal from "./EditTaskModal";

const TaskCard = ({ task, onStatusChange }) => {
    const [showEdit,setShowEdit]=useState(false);
  const removeTask = async () => {
    if (!window.confirm("Delete Task?")) return;

    await deleteTask(task._id);

    window.location.reload();
  };

  const badge = {
    Low: "bg-green-100 text-green-700",

    Medium: "bg-yellow-100 text-yellow-700",

    High: "bg-orange-100 text-orange-700",

    Urgent: "bg-red-100 text-red-700",
  };

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="font-bold text-lg">{task.title}</h3>

     <div className="flex justify-between">



<div className="flex gap-2">

<button onClick={()=>setShowEdit(true)}>

<Pencil size={18}/>

</button>

<button onClick={removeTask}>

<Trash2 color="red"/>

</button>

</div>

</div>

      <p className="text-gray-500 mt-3">{task.description}</p>

      <div className="flex justify-between mt-5">
        <span className={`px-3 py-1 rounded-full ${badge[task.priority]}`}>
          {task.priority}
        </span>

        <div className="flex items-center gap-2">
          <Calendar size={16} />

          {new Date(task.dueDate).toLocaleDateString()}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-5">
        <User size={18} />

        {task.assignedTo?.name || "Unassigned"}
      </div>

      <select
        className="border rounded w-full mt-5 p-2"
        value={task.status}
        onChange={(e) => onStatusChange(task._id, e.target.value)}
      >
        <option>Todo</option>

        <option>In Progress</option>

        <option>Review</option>

        <option>Completed</option>
      </select>

        {

showEdit &&

<EditTaskModal

task={task}

closeModal={()=>setShowEdit(false)}

refreshTasks={()=>window.location.reload()}

/>

}

    </div>
  );
};

export default TaskCard;
