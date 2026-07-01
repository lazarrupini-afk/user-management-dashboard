// This file is the ONLY place in the app that talks to the network.
// Every other file asks these functions to fetch/save/delete data,
// instead of calling fetch() directly. This keeps the API logic in one spot.

const BASE_URL = "https://jsonplaceholder.typicode.com/users";

// A small helper so we don't repeat error-checking logic in every function.
async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

// JSONPlaceholder returns { name: "Leanne Graham", company: { name: "..." } }
// but our UI needs separate firstName/lastName/department fields.
// We map the raw API shape to our app's shape in this ONE place, so the
// rest of the app never has to think about the difference.
function mapApiUserToAppUser(apiUser) {
  const [firstName, ...rest] = apiUser.name.split(" ");
  return {
    id: apiUser.id,
    firstName: firstName || "",
    lastName: rest.join(" ") || "",
    email: apiUser.email,
    department: apiUser.company?.name || "",
  };
}

// GET /users -> fetch the full list of users
export async function fetchUsers() {
  const response = await fetch(BASE_URL);
  const data = await handleResponse(response);
  return data.map(mapApiUserToAppUser);
}

// POST /users -> create a new user
// Note: JSONPlaceholder doesn't really save this, but it responds as if it did
// (it echoes back the data you sent, plus a fake new id).
export async function createUser(userData) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return handleResponse(response);
}

// PUT /users/:id -> update an existing user
export async function updateUser(id, userData) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return handleResponse(response);
}

// DELETE /users/:id -> delete a user
export async function deleteUser(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
}
