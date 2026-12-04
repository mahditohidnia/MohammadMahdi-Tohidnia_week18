
const BASE_URL = "http://localhost:3001/contacts";

const handleResponse = async (response, errorMessage) => {
  if (!response.ok) {
    throw new Error(errorMessage);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
};

export const getContacts = async () => {
  const response = await fetch(BASE_URL);

  return handleResponse(response, "Failed to fetch contacts");
};

export const addContact = async (contact) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contact),
  });

  return handleResponse(response, "Failed to add contact");
};

export const deleteContact = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  await handleResponse(response, "Failed to delete contact");

  return true;
};

export const updateContact = async (id, contact) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contact),
  });

  return handleResponse(response, "Failed to update contact");
};
