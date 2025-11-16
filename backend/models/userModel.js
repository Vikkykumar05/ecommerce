import fs from "fs-extra";

const FILE_PATH = "./users.json";

export const getUsers = async () => {
  const data = await fs.readFile(FILE_PATH, "utf-8");
  return JSON.parse(data);
};

export const saveUsers = async (users) => {
  await fs.writeFile(FILE_PATH, JSON.stringify(users, null, 2));
};
