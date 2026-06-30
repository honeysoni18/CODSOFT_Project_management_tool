import TaskColumn from "./TaskColumn";

const KanbanBoard = ({ tasks, onStatusChange }) => {

    const todo = tasks.filter(task => task.status === "Todo");

    const progress = tasks.filter(task => task.status === "In Progress");

    const review = tasks.filter(task => task.status === "Review");

    const completed = tasks.filter(task => task.status === "Completed");

    return (

        <div className="grid grid-cols-4 gap-5">

            <TaskColumn
                title="Todo"
                tasks={todo}
                onStatusChange={onStatusChange}
            />

            <TaskColumn
                title="In Progress"
                tasks={progress}
                onStatusChange={onStatusChange}
            />

            <TaskColumn
                title="Review"
                tasks={review}
                onStatusChange={onStatusChange}
            />

            <TaskColumn
                title="Completed"
                tasks={completed}
                onStatusChange={onStatusChange}
            />

        </div>

    );

};

export default KanbanBoard;