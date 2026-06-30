import API from "./api";

export const dashboardStats = async () => {

    const { data } = await API.get("/dashboard");

    return data;

};