const BASE_URL = "http://localhost:3000/api";

const request = async (path, options = {}) => {
	const token = localStorage.getItem("token");
	const headers = {
		...(options.body ? { "Content-Type": "application/json" } : {}),
		...(token ? { Authorization: `Bearer ${token}` } : {}),
		...options.headers,
	};

	let response;
	try {
		response = await fetch(`${BASE_URL}${path}`, { ...options, headers });
	} catch (error) {
		throw new Error("Tidak dapat terhubung ke server. Pastikan backend berjalan.");
	}

	if (response.status === 204) return null;

	const body = await response.json().catch(() => null);
	if (!response.ok) {
		throw new Error(body?.message || `Permintaan gagal (status ${response.status})`);
	}
	return body.data;
};

export const loginUser = async (email, password) => {
	const data = await request("/auth/login", {
		method: "POST",
		body: JSON.stringify({ email, password }),
	});
	localStorage.setItem("token", data.token);
	return data;
};

export const logoutUser = () => {
	localStorage.removeItem("token");
};

export const fetchPositions = () => request("/positions");
export const fetchPlayers = () => request("/players");

export const createPlayer = (data) =>
	request("/players", { method: "POST", body: JSON.stringify(data) });

export const updatePlayer = (id, data) =>
	request(`/players/${id}`, { method: "PUT", body: JSON.stringify(data) });

export const deletePlayer = (id) =>
	request(`/players/${id}`, { method: "DELETE" });