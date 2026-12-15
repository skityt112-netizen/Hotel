import { apiRequest } from "./api.js";

export function hasSession() {
  return Boolean(localStorage.getItem("hotel_token"));
}

export function getRole() {
  return localStorage.getItem("hotel_role") || "manager";
}

export function isAdmin() {
  return getRole() === "admin";
}

export function saveSession(token, role = "manager") {
  if (!token) throw new Error("Сервер не вернул токен авторизации");
  localStorage.setItem("hotel_token", token);
  localStorage.setItem("hotel_role", role);
}

export function clearSession() {
  localStorage.removeItem("hotel_token");
  localStorage.removeItem("hotel_role");
}

export async function logout() {
  const token = localStorage.getItem("hotel_token");
  if (token) {
    try {
      await apiRequest("Выход администратора");
    } catch {
      
    }
  }
  clearSession();
}
