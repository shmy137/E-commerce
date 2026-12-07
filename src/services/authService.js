
import axios from "axios";

const USER_API = "http://localhost:3000/users";

export async function registerUser(data) {
  const response = await axios.get(USER_API, {
    params: { email: data.email },
  });

  if (response.data.length > 0) {
    throw new Error("Email already Registered");
  }

  const newUser = await axios.post(USER_API, {
    ...data,
    createdAt: new Date().toISOString(),
  });

  return newUser.data;
}

export async function loginUser(email, password) {
  const response = await axios.get(USER_API, {
    params: { email: email.trim() },
  });

  const loggedUser = response.data.find(
    (user) =>
      user.email.trim().toLowerCase() === email.trim().toLowerCase() &&
      user.password === password
  );

  if (!loggedUser) {
    throw new Error("Invalid Credentials");
  }

  if (loggedUser.isBlocked) {
    throw new Error("Your account has been blocked. Please contact support.");
  }

  return loggedUser;
}

export async function updateUser(userId, updatedData) {
  const response = await axios.patch(
    `${USER_API}/${userId}`,
    updatedData
  );

  return response.data;
}
