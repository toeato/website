const BASE_URL = "https://api.example.com/users";

export async function getUsers(search: string) {
  const response = await fetch(`${BASE_URL}/location/search-address?search=${search}`);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}
