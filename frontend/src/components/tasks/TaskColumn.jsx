import TaskCard from "./TaskCard";

const TaskColumn = ({ title, tasks, onStatusChange }) => {

    return (

        <div className="bg-slate-100 rounded-xl p-4 min-h-[600px]">

            <div className="flex justify-between items-center mb-5">

                <h2 className="text-xl font-bold">

                    {title}

                </h2>

                <span className="bg-blue-600 text-white rounded-full px-3 py-1">

                    {tasks.length}

                </span>

            </div>

            <div className="space-y-4">

                {

                    tasks.map(task => (

                        <TaskCard

                            key={task._id}

                            task={task}

                            onStatusChange={onStatusChange}

                        />

                    ))

                }

            </div>

        </div>

    );

};

export default TaskColumn;