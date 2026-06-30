import API from "./api";

export const getProfile = async () => {
  const { data } = await API.get("/users/profile");

  return data;
};

export const getUsers = async () => {
    const { data } = await API.get("/users");
    return data.users;
};

export const updateProfile = async (user) => {
  const { data } = await API.put("/users/profile", user);

  return data;
};

export const changePassword = async (passwords) => {
  const { data } = await API.put("/users/change-password", passwords);

  return data;
};
//========================================================================================
