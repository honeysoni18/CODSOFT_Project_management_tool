import API from "./api";

export const getProjects = async () => {
    const { data } = await API.get("/projects");
    return data.projects;
};

export const createProject = async (project) => {
    const { data } = await API.post("/projects", project);
    return data.project;
};

export const updateProject = async (id, project) => {
    const { data } = await API.put(`/projects/${id}`, project);
    return data.project;
};

export const deleteProject = async (id) => {
    await API.delete(`/projects/${id}`);
};