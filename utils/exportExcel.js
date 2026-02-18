import xlsx from "xlsx";
export const UsertoExcel = (users) => {
  const plainUsers = users.map((user) => user.toObject());
  const worksheet = xlsx.utils.json_to_sheet(plainUsers);
  const workbook = xlsx.utils.book_new();
  xlsx.utils.book_append_sheet(workbook, worksheet, "Users");

  const filePath = "./users.xlsx";
  xlsx.writeFile(workbook, filePath);

  return filePath;
};
