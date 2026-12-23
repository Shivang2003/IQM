export const handleApiError = (error) => {
  if (error.response) {
    return {
      status: error.response.status,
      message:
        error.response.data?.message ||
        error.response.data?.error ||
        "Something went wrong.",
      data: error.response.data,
    };
  }

  if (error.request) {
    return {
      status: null,
      message: "Unable to connect to the server.",
      data: null,
    };
  }

  return {
    status: null,
    message: error.message || "Unexpected error occurred.",
    data: null,
  };
};