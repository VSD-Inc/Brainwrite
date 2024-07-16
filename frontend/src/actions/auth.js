/** @format */

// import {
//   FETCH_ALL,
//   CREATE,
//   UPDATE,
//   DELETE,
//   LIKE,
// } from "../constants/actionTypes";
// These will represent API calls, Im going to write an example use,
// but I will switch it out for our own use case when I figure out what that is!

export const signin = (formData, navigate) => async (dispatch) => {
  try {
    // log in user
    navigate("/beginHere");
  } catch (error) {
    console.log(error);
  }
};
export const signup = (formData, navigate) => async (dispatch) => {
  try {
    // sign up user
    navigate("/beginHere");
  } catch (error) {
    console.log(error);
  }
};
