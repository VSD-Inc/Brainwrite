/** @format */

import React from "react";

//This is called .jsx, for only one reason, that being that the logo in the direcotry is different.
//Helps you visually indentify components. Thats it.
//function movieCard(props) {
export function MovieCard({ movie1 }) {
  // {movie1} is a slightly more convenient way to access props vars
  //Now you dont have to say props.movie1 every time!
  //It is because you are taking in props, and turning it into an object of type {movie1}
  //So it works, since props are like bendy or something
  return (
    <div className="movie">
      <div>
        <p>{movie1.Year}</p>
      </div>
      <div>
        <img
          src={
            movie1.Poster !== "N/A"
              ? movie1.Poster
              : "https://via.placeholder.com/400"
          }
          alt={movie1.Title}
        />
      </div>
      <div>
        <span>{movie1.Type}</span>
        <h3>{movie1.Title}</h3>
      </div>
    </div>
  );
}
export default MovieCard;
