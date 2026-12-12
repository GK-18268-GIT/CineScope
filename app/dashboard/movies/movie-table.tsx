import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MovieThumbnail } from "./movie-thumbnail";
import type { Movie } from "./types";

interface MovieTableProps {
  movies: Movie[];
}

export default function MovieTable({ movies }: MovieTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableCaption className="sr-only">Admin Movies Table</TableCaption>
        <TableHeader>
          <TableRow className="bg-accent/50 hover:bg-accent hover:cursor-pointer">
            <TableHead className="w-20">#</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Year</TableHead>
            <TableHead>Genre</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {movies.map((movie, idx) => (
            <TableRow
              key={`movie-${movie.id}`}
              className="hover:bg-accent hover:cursor-pointer"
            >
              <TableCell className="font-medium text-muted-foreground">
                {idx + 1}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <MovieThumbnail poster={movie.poster} title={movie.title} />
                  <span className="font-medium max-w-60 text-wrap line-clamp-2">
                    {movie.title}
                  </span>
                </div>
              </TableCell>
              <TableCell>{movie.year}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {movie.genres.map((genre, idx) => (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="text-xs rounded"
                    >
                      {genre}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell>
                {Number.isFinite(movie.imdb.rating)
                  ? movie.imdb.rating.toFixed(1)
                  : "N/A"}
              </TableCell>
              <TableCell>
                <Badge>{movie.status}</Badge>
              </TableCell>
              <TableCell>
                <button className="bg-blue-500 text-white px-4 py-2 rounded">
                  Edit
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}