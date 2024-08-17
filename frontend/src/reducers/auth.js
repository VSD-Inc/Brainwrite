/** @format */

import { AUTH, LOGOUT, CHECKAUTH } from "../constants/actionTypes";
import * as routes from "../constants/routeNames.js";

const authReducer = (state = { authData: null }, action) => {
  // console.log("Here in auth reducer!");
  switch (action.type) {
    case AUTH:
      //console.log(action?.data);
      localStorage.setItem("profile", JSON.stringify({ ...action?.data }));
      return { ...state, authData: action?.data };
    case LOGOUT:
      localStorage.clear();
      return { ...state, authData: null };

    default:
      return state;
  }
};

export default authReducer;
