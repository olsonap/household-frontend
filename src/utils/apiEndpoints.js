// Base API URL (adjust if needed)
const BASE_URL = "http://olsonhousehold:8000";  // or "http://localhost:8000/api" if separate frontend

export const API = {
  home: `${BASE_URL}/`,

  notes: {
    list: `${BASE_URL}/notes/`,
    detail: (id) => `${BASE_URL}/notes/${id}/`,
  },

  familyNotes: {
    list: `${BASE_URL}/family-notes/`,
    detail: (id) => `${BASE_URL}/family-notes/${id}/`,
  },

  shopping: {
    list: `${BASE_URL}/shopping/`,
    detail: (id) => `${BASE_URL}/shopping/${id}/`,
  },

  contacts: {
    list: `${BASE_URL}/contacts/`,
    detail: (id) => `${BASE_URL}/contacts/${id}/`,
  },

  chores: {
    list: `${BASE_URL}/chores/`,
    detail: (id) => `${BASE_URL}/chores/${id}/`,
  },

  choresAssignments: {
    list: `${BASE_URL}/chores/assignments/`,
    detail: (id) => `${BASE_URL}/chores/assignments/${id}/`,
  },

  events: {
    list: `${BASE_URL}/events/`,
    detail: (id) => `${BASE_URL}/events/${id}/`,
  },

  weeklyMeals: {
    list: `${BASE_URL}/weekly-meals/`,
    detail: (id) => `${BASE_URL}/weekly-meals/${id}/`,
  },

  profiles: {
    list: `${BASE_URL}/auth/users/`,
    detail: (id) => `${BASE_URL}/auth/users/${id}/`,
  },

  currentProfile: {
    list: `${BASE_URL}/auth/profile/`,
    detail: (id) => `${BASE_URL}/auth/profile/${id}/`,
  },

  weather: {
    list: `https://api.open-meteo.com/v1/forecast`,
  },

  health: `${BASE_URL}/health/`,
};
