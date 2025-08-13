import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
	baseURL: API_BASE_URL,
});

// Add a request interceptor to include auth token and handle FormData
api.interceptors.request.use((config) => {
	const token = localStorage.getItem("token");

	if (!config.headers) {
		config.headers = {};
	}

	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}

	// Don't set Content-Type for FormData, let the browser set it with the boundary
	if (config.data instanceof FormData) {
		delete config.headers["Content-Type"];
	}

	return config;
});

// News API
export const fetchNews = (params?: {
	category?: string;
	is_featured?: boolean;
}) => {
	return api.get("/news", { params });
};

export const fetchNewsById = (id: number) => {
	return api.get(`/news/${id}`);
};

export const createNews = (newsData: FormData) => {
	return api.post("/news", newsData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
};

export const updateNews = (id: number, newsData: FormData) => {
	return api.put(`/news/${id}`, newsData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
};

export const deleteNews = (id: number) => {
	return api.delete(`/news/${id}`);
};

// Events API
export const fetchEvents = (params?: {
	is_upcoming?: boolean;
	is_featured?: boolean;
}) => {
	return api.get("/events", { params });
};

export const fetchEventById = (id: number) => {
	return api.get(`/events/${id}`);
};

export const createEvent = (eventData: FormData) => {
	// Debug: Log the request configuration
	console.log("Creating event with data:", {
		url: "/events",
		method: "POST",
		formData: Array.from(eventData.entries()),
	});

	return api.post("/events", eventData);
};

export const updateEvent = (id: number, eventData: FormData) => {
	// Debug: Log the request configuration
	console.log("Updating event with data:", {
		url: `/events/${id}`,
		method: "PUT",
		formData: Array.from(eventData.entries()),
	});

	return api.put(`/events/${id}`, eventData);
};

export const deleteEvent = (id: number) => {
	return api.delete(`/events/${id}`);
};

export default api;
