// Base URL of the FastAPI back end. Set VITE_API_URL at build time for a deployed back end.
export const API = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/$/, "");
