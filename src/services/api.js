import collectionText from "../../api/collection.yml?raw";
import YAML from "yaml";

const collection = YAML.parse(collectionText);
const requests = new Map();

function indexRequests(items = []) {
  for (const item of items) {
    if (item.items) indexRequests(item.items);
    if (item.http) requests.set(item.info.name, item.http);
  }
}

indexRequests(collection.items);

export const apiBase =
  import.meta.env.VITE_API_BASE_URL || "http://10.74.10.10/api";

function toFormBody(body) {
  const params = new URLSearchParams();
  const append = (key, value) => {
    if (value === undefined || value === null) return;
    if (Array.isArray(value)) {
      value.forEach((item, index) => append(`${key}[${index}]`, item));
    } else if (typeof value === "object" && !(value instanceof File)) {
      Object.entries(value).forEach(([childKey, childValue]) =>
        append(`${key}[${childKey}]`, childValue),
      );
    } else {
      params.append(key, value);
    }
  };
  Object.entries(body || {}).forEach(([key, value]) => append(key, value));
  return params;
}

function handleUnauthorized() {
  localStorage.removeItem("hotel_token");
  localStorage.removeItem("hotel_role");
  window.dispatchEvent(new Event("hotel:unauthorized"));
}

function errorMessage(data, status) {
  if (typeof data === "string") {
    if (data.includes("/api/unauthorized"))
      return "Сессия истекла. Войдите снова.";
    return data && !data.trimStart().startsWith("<")
      ? data
      : `Ошибка запроса (${status})`;
  }
  if (data?.errors) {
    const first = Object.values(data.errors).flat()[0];
    if (first) {
      const fields = Object.keys(data.errors);
      return fields.length > 1
        ? `${first} (проверьте поля: ${fields.join(", ")})`
        : first;
    }
  }
  if (data?.error) {
    return typeof data.error === "string"
      ? data.error
      : data.error.message || `Ошибка запроса (${status})`;
  }
  return data?.message || `Ошибка запроса (${status})`;
}

export async function apiRequest(
  name,
  { path, body, token, headers = {}, bodyType, method } = {},
) {
  const request = requests.get(name);
  if (!request) throw new Error(`В коллекции Bruno не найден запрос «${name}»`);

  const url =
    path || request.url.replace(/^https:\/\/server\.vippo\.ru\/api/, apiBase);
  const savedToken = localStorage.getItem("hotel_token");
  const collectionToken =
    request.auth?.type === "bearer" ? request.auth.token : "";
  const authToken =
    token ||
    savedToken ||
    (collectionToken && !collectionToken.startsWith("{{")
      ? collectionToken
      : "");
  const requestHeaders = { ...headers };

  const isForm =
    bodyType === "form" ||
    body instanceof URLSearchParams ||
    body instanceof FormData;
  const payload =
    body === undefined
      ? undefined
      : body instanceof FormData
        ? body
        : isForm
          ? body instanceof URLSearchParams
            ? body
            : toFormBody(body)
          : JSON.stringify(body);

  if (!isForm && payload !== undefined) {
    requestHeaders["Content-Type"] = "application/json";
  }
  if (!(body instanceof FormData)) requestHeaders["Accept"] = "application/json";
  if (authToken) requestHeaders.Authorization = `Bearer ${authToken}`;

  const response = await fetch(url, {
    method: method || request.method,
    headers: requestHeaders,
    ...(payload === undefined ? {} : { body: payload }),
  });
  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    if (response.status === 401) handleUnauthorized();
    throw new Error(errorMessage(data, response.status));
  }
  if (
    (data && typeof data === "object" && data.error) ||
    (typeof data === "string" &&
      (/^\s*Unauthenticated\.?\s*$/i.test(data) ||
        data.includes("/api/unauthorized")))
  ) {
    const code = Number(data?.error?.code) || response.status;
    if (code === 401 || (typeof data === "string" && data.includes("/api/unauthorized"))) {
      handleUnauthorized();
    }
    throw new Error(errorMessage(data, code));
  }
  return data;
}
