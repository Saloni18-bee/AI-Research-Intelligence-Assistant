import api from "./axios";

export const uploadDocument = async (
  file
) => {
  const formData = new FormData();

  formData.append(
    "file",
    file
  );

  const response = await api.post(
    "/documents",
    formData
  );

  return response.data;
};