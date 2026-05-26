export const detectModels = (files) =>
  files
    .filter((file) => file.content.includes("mongoose.Schema") || file.path.toLowerCase().includes("/models/"))
    .map((file) => ({
      name: file.name.replace(file.extension, ""),
      file: file.path
    }))
    .slice(0, 50);

export const detectServices = (files) =>
  files
    .filter((file) => file.path.toLowerCase().includes("/services/") || file.name.toLowerCase().includes("service"))
    .map((file) => ({
      name: file.name.replace(file.extension, ""),
      file: file.path
    }))
    .slice(0, 50);
