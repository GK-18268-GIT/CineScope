import { searchMovies } from "@/actions/movies"
import MovieTable from "./movie-table"

export default async function MovieData() {
    const { data, success } = await searchMovies();

    if(!success || !data) {
        return (
            <div className="flex items-center justify-center h-full">
                <div>No movies found  in the database</div>
            </div>
        )
    }

    const refineMovies = data.map((movie) => ({
        id: movie._id.toString(),
        title: movie.title,
        year: movie.year,
        plot: movie.plot,
        rated: movie.rated ?? "N/A",
        runtime: movie.runtime,
        genres: movie.genres,
        status: movie.status ?? "Published",
        poster: movie.poster,
        backdrop: movie.backdrop,
        directors: movie.directors,
        imdb: movie.imdb,
        rating: movie.rating,
    }));

    return <MovieTable movies={refineMovies} />

}