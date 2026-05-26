import api from "./axios";

export const uploadRepository = ({ projectId, file }) => {
  const formData = new FormData();
  formData.append("projectId", projectId);
  formData.append("repository", file);

  return api.post("/repositories/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
};
