"use server";

// import { MovieActionResponse } from "./type";
import { db } from "@/db";
import type { MovieActionResponse } from "@/actions/type";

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
    const movies = await db.collection("movies").find().limit(50).toArray();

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
        message: "An error occured while searching moves.",
        data: [],
    }
  }
}
