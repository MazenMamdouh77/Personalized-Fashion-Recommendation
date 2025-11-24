import {jwtDecode} from "jwt-decode";

export const setAuthToken = (token) => {
  localStorage.setItem("token", token);
};
export const getAuthToken = () => {
  if (localStorage.getItem("token")) {
    const user = jwtDecode(localStorage.getItem("token"));
    if (Date.now() >= user.exp * 1000) {
      removeAuthToken();
      return {};
    }
    return { token: localStorage.getItem("token"), user: user };
  } else {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    if (urlParams.has("token")) {
      const tokenFromQuery = urlParams.get("token");
      const user = jwtDecode(tokenFromQuery);
      return { token: tokenFromQuery, user: user };
    } else {
      return {};
    }
  }
};


export const removeAuthToken = () => {
  if (localStorage.getItem("token")) {
    localStorage.removeItem("token");
  }
};
