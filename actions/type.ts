export interface Movie {
    _id: string;
    title: string;
    plot: string;
    poster: string;
    year: number;
    runtime: number;
    released: string;
    imdb: {rating: number};
    genres: string[];
    directors: string[];
    type: string;
}

export interface MovieActionResponse {
    movies: Movie[];
    message: string;
    success: boolean;
}

export interface AddMovieRequest {
    title: FormDataEntryValue;
    year: FormDataEntryValue | number;
    directors: FormDataEntryValue[];
    genres: FormDataEntryValue[];
    imdb: {rating: number};
    rated: FormDataEntryValue;
    runtime: FormDataEntryValue | number;
    plot: FormDataEntryValue;
    poster: FormDataEntryValue;
    backdrop: FormDataEntryValue;
    status: FormDataEntryValue;
    lastUpdate: FormDataEntryValue;
}