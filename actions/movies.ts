"use server";

// import { MovieActionResponse } from "./type";
import { db } from "@/db";
import type { AddMovieRequest, MovieActionResponse } from "@/actions/type";

export async function getMovies() {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/v1/movies?limit=18`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        next: { revalidate: 60 },
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { movies }: MovieActionResponse = await response.json();

    return movies;
  } catch (error) {
    console.log("Error fetching movies: ", error);
    return [];
  }
}

export async function searchMovies() {
  try {
    const movies = await db.collection("movies_v2").find().limit(50).toArray();

    if (movies && movies.length > 0) {
      return {
        success: true,
        message: `Found ${movies.length} movies for the search query.`,
        data: movies,
      };
    } else {
        return {
            success: false,
            message: "No movie found for the search query."
        };
    }
  } catch (error) {
    console.log("Enter searching movies: ", error);
    return {
        success: false,
        message: "An error occurred while searching moves.",
        data: [],
    }
  }
}

export async function addMovie(movieDoc:AddMovieRequest) {
  console.log("SERVER::", movieDoc)

  if(!movieDoc.title || movieDoc.year) {
    return {
      success: false,
      message: "Title and Year are required fields.",
      data: null,
    };
  }

  try {
    const result = await db.collection("movie_v2").insertOne(movieDoc);

    if(result.acknowledged) {
      //Revalidate Movie

      return {
        success: true,
        message: "Movie added successfully!",
      };
    } else {
      return {
        success: false,
        message: "Failed to add movie!",
        data: null,
      };
    }
  } catch (error) {
    console.log("Error occurred while adding movie", error);

    return {
        success: false,
        message: "Error occurred while adding movie",
        data: null,
      }

  }

}
