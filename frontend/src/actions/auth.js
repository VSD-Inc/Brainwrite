/** @format */

import { AUTH } from "../constants/actionTypes";
import * as api from "../api/index.js";

export const signin = (formData, navigate) => async (dispatch) => {
  console.log(formData);

  try {
    const response = await api.signIn(formData);
    const data = response?.data;
    dispatch({ type: AUTH, data });
    navigate("/beginHere");
  } catch (error) {
    console.log("Error in signin:", error);
  }
};

export const signup = (formData, navigate) => async (dispatch) => {
  try {
    const response = await api.signUp(formData);
    const data = response?.data;
    dispatch({ type: AUTH, data });
    navigate("/beginHere");
  } catch (error) {
    console.log("Error in signup:", error);
  }
};
export const googleAuth =
  (tokenResponse, profile, navigate) => async (dispatch) => {
    console.log("In googleAuth action. Token response:");
    console.log(tokenResponse);
    console.log("PROFILE: ");
    console.log(profile);
    try {
      const response = await api.googleAuth({
        tokenInput: tokenResponse,
        profile,
      });
      const data = response?.data;
      dispatch({ type: AUTH, data });
      navigate("/beginHere");
    } catch (error) {
      console.log("Error in Google Auth:", error);
    }
  };
