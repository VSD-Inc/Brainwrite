/** @format */

import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

//Middleware ex. from youtube video
//User wants to like a post.
//He clicks the like button.
//We go to the auth middleware, before making the backend call,
//and auth middleware confirms or denies the requst.
//We use next(), saying, verify, and then do the next thing. This is passed in.

const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const isCustomAuth = token.length < 500;
    // Right now, the token length being greater than 500 means it's Google.
    //If we later add other forms of auth, we may need to figure out another way to do this.

    let decodedData;

    if (token && isCustomAuth) {
      decodedData = jwt.verify(token, process.env.TOKEN_KEY);

      console.log("custom decodedData");
      console.log(decodedData);
      console.log("id");
      console.log(decodedData?.id);

      req.userId = decodedData?.id;
    } else {
      decodedData = jwt.decode(token);
      console.log("google decodedData");

      console.log(decodedData);
      console.log("sub");
      console.log(decodedData?.sub);

      req.userId = decodedData?.sub;
    }

    next();
  } catch (error) {
    console.log(error);
  }
};

export default auth;

//Delete later but here is an exampe middleware use. This would be in a route file:

/*import auth from ""../middleware/auth.js";
import express from "express";

const router = express();

//We have our create room call, which we would want to authenticate the use. 
//DONT DO: 
router.post('/createRoom', createRoom);
//INSTEAD DO: 
router.post('/id:createRoom', auth, createRoom);
router.delete('/id:deleteRoom', auth, deleteRoom);



*/
