import express, { query } from "express";
import cors from 'cors';
import { connect, disconnect } from './Database/mongoDBServer.js';
//import { BackendErrorType } from "./src/BackendError.js";
//import bodyParser from 'body-parser';

// Import the abstracted helper functions from the other files
const app = express();
const path = require('path')
app.use(cors());
const port = process.env.PORT || 3000;

app.get("/", (request, response) => {
    response.send({ worked: true });
});

/**
 * Checks if all query fields are present.
 * @param {Array} queryList - List of query fields to be validated.
 * @returns {boolean} - Returns true if all query fields are present, false otherwise.
 */
function isValidQuery(queryList) {
    return queryList.every(field => field !== undefined);
}

/**
 * Validates the rating for a post.
 * @param {Object} user - The user object.
 * @param {Object} post - The post object.
 * @param {string} ratingType - The type of rating (like or dislike).
 * @returns {boolean} - Returns true if the user has not already liked or disliked the post, false otherwise.
*/
// function validateRating(user, post, ratingType) {
//     let likes = post.likes_list;
//     let dislikes = post.dislikes_list;

//     if (likes.includes(user.username) || dislikes.includes(user.username)) {
//         return false;
//     }
//     else {
//         return true;
//     }
// }

/**
 * Search query field: { username, password }
 * Login API endpoint.
 * Validates the username and password provided in the query parameters.
 * If valid, returns a JSON object with a success message and account information.
 * If invalid, throws a backend error with an appropriate message.
 * @httpMethod GET
 * @example
 * Request:
 *    GET /api/feed?username=johndoe&xPosts=10&pageNum=0
 * Response (Success):
 *    [
 *      {
 *          "_id": "5ff8ac275c821433f8f59c29",
 *          "username": "johndoe",
 *          "title": "Example Post",
 *          "description": "This is an example post.",
 *          "date_created": "2023-05-10T12:00:00Z",
 *          // Additional fields...
 *      },
 *      // Additional posts...
 *    ]
 * Response (Error): // See BackendError.js for more information
 */
// app.get('/api/login', async (req, res, next) => {
//     try {
//         let query = req.query;
//         if (!isValidQuery([query.username, query.password]))
//             throw BackendErrorType.INVALID_QUERY;
//         let responseData = await login(query.username, query.password);
//         res.json(responseData);

//     } catch (error) {
//         next(error);
//     }
// });

// Handles errors thrown to Express
app.use((error, req, res, next) => {
    const msg = error.message !== undefined ? error.message : "Something went wrong.";
    const status = error.status !== undefined ? error.status : 700;
    console.error(error);
    res.status(status).send(msg);
});

// Launch server

let server;

export async function start() {
    console.log("Starting...")
    if (server)
        return;
    //await connect();
    server = app.listen(port, () => console.log(`App is running on port ${port}`));
}

export async function stop() {
    server.close();
    //await disconnect();
}

await start();
