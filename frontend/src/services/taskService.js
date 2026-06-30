import API from "./api";

export const getTasks = async () => {
    const { data } = await API.get("/tasks");
    return data.tasks;
};

export const createTask = async (task) => {
    const { data } = await API.post("/tasks", task);
    return data.task;
};

export const updateTask = async (id, task) => {
    const { data } = await API.put(`/tasks/${id}`, task);
    return data.task;
};

export const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
};

export const updateStatus = async (id, status) => {
    await API.patch(`/tasks/${id}/status`, {
        status
    });
};