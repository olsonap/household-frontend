import { API } from "./apiEndpoints";

const defaultHeaders = {
  "Content-Type": "application/json",
};

/**
 * Read CSRF token from cookies
 */
function getCSRFToken() {
  const match = document.cookie.match(/csrftoken=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Resolve the correct endpoint from API map
 */
function resolveEndpoint(resource, id = null) {
  if (!API[resource]) {
    throw new Error(`Unknown API resource: ${resource}`);
  }
  if (id) {
    return API[resource].detail(id);
  }
  return API[resource].list || API[resource];
}

/**
 * Core fetch wrapper
 */
async function doRequest(url, options = {}) {
  const csrfToken = getCSRFToken();
  const headers = {
    ...defaultHeaders,
    ...(csrfToken && { "X-CSRFToken": csrfToken }),
    ...options.headers,
  };

  const res = await fetch(url, {
    credentials: "include",
    mode: "cors",
    ...options,
    headers,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${options.method || "GET"} ${url} failed: ${text}`);
  }

  if (res.status !== 204) {
    return res.json();
  }
  return true;
}

export const crud = {
  async get(resource, id = null, params = {}) {
    const url = resolveEndpoint(resource, id);
    // Append query parameters if any
    const url_w_params = Object.keys(params).length
      ? `${url}?${new URLSearchParams(params).toString()}`
      : url;

    return doRequest(url_w_params);
  },

  async post(resource, data) {
    return doRequest(resolveEndpoint(resource), {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async put(resource, id, data) {
    return doRequest(resolveEndpoint(resource, id), {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  async delete(resource, id) {
    return doRequest(resolveEndpoint(resource, id), {
      method: "DELETE",
    });
  },
};
