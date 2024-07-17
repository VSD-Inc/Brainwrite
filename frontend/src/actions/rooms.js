/** @format */

import { MAKEROOM } from "../constants/actionTypes";
import * as api from "../api/index.js";

export const makeRoom = (userInfo, navigate) => async (dispatch) => {
  console.log(userInfo);

  try {
    const id = userInfo?.result?._id;
    console.log("id:");
    console.log(id);
    console.log("FETCHING RESPONSE");
    const response = await api.startRoom(id);
    console.log("RESPONSE:");
    console.log(response);

    const data = response?.data;
    dispatch({ type: MAKEROOM, data });
    // navigate("/beginHere");
  } catch (error) {
    console.log("Error in makeRoom:", error);
  }
};
