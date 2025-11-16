import { getUsers, saveUsers } from "../models/userModel.js"

// GET all users
export const getAllUsers = async (req, res) => {
  const users = await getUsers();
  res.json(users);
};

// GET user by ID
export const getUserById = async (req, res) => {
  const users = await getUsers();
  const user = users.find((u) => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
};

// CREATE new user
export const createUser = async (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email required" });
  }

  const users = await getUsers();

  const newUser = {
    id: Date.now(),
    name,
    email,
    age: age || null
  };

  users.push(newUser);
  await saveUsers(users);

  res.status(201).json(newUser);
};

// UPDATE user
export const updateUser = async (req, res) => {
  const { name, email, age } = req.body;
  const users = await getUsers();
  const user = users.find((u) => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = name ?? user.name;
  user.email = email ?? user.email;
  user.age = age ?? user.age;

  await saveUsers(users);

  res.json(user);
};

// DELETE user
export const deleteUser = async (req, res) => {
  let users = await getUsers();
  const filtered = users.filter((u) => u.id !== parseInt(req.params.id));

  if (filtered.length === users.length) {
    return res.status(404).json({ message: "User not found" });
  }

  await saveUsers(filtered);
  res.json({ message: "User deleted" });
};
