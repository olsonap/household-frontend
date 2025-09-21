import React, { createContext, useEffect, useReducer } from "react";
import { crud } from "../utils/api.js";

const initialState = {
  tasks: [],
  nudges: [],
  habits: [],
  profile: {},
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.payload] };
    // add other cases...
    case "SET_PROFILE":
      return { ...state, profile: action.payload };
    default:
      return state;
  }
}

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const fetchCurrentProfile = async () => {
      try {
        const response = await crud.get("currentProfile");
        dispatch({ type: "SET_PROFILE", payload: response });
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };

    fetchCurrentProfile();
  }, []);

  return (
    <GlobalContext.Provider value={{ ...state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
};

