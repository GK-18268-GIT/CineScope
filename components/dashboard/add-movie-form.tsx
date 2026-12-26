import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { addMovie } from "@/actions/movies"
import { AddMovieRequest } from "@/actions/type"

const YEARS = ['2026', '2025', '2024'];
const GENRES = ['Sci-Fi', 'Action', 'Adventure'];
const STATUSES = ['Published', 'Draft', 'Achieved'];

interface AddMovieFormProps {
    showDialog: (value: boolean) => void;
}

export default function AddMovieForm({ showDialog }: AddMovieFormProps) {
    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        const movie: AddMovieRequest = {
            title: formData.get("title") ?? "",
            year: formData.get("year") ?? "",
            directors: [formData.get("director") ?? ""],
            genres: [formData.get("genre") ?? ""],
            imdb: {
                rating: Number(formData.get("rating") ?? "")
            },
            rated: "G",
            runtime: Number(formData.get("runtime") ?? ""),
            plot: formData.get("overview") ?? "",
            poster: formData.get("poster") ?? "",
            backdrop: formData.get("backdrop") ?? "",
            status: formData.get("status")?.toString().toLocaleLowerCase() ?? "",
            lastUpdate: new Date().toISOString()
        };

        console.log("Movie", movie)

        try {
            const response = await addMovie(movie);
            if(response) {
                console.log("Response", response)
            }
        } catch  {
            //
        }
    }

    return(
        <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="title">
                        Title<span className="text-red-500">*</span>
                    </Label>
                    <input 
                        id="title"
                        name="title"
                        type="name"
                        placeholder="Enter Movie Title"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="year">
                            Year<span className="text-red-500">*</span>
                    </Label>

                    <Select name="year">
                        <SelectTrigger className="w-full data-size-default:h-10 mb-0" size="default">
                            <SelectValue placeholder="Please Select a Year" />
                        </SelectTrigger>
                        <SelectContent id="year">
                            <SelectGroup>
                                {YEARS.map((year) => (
                                <SelectItem
                                    key={`year-${year}`}
                                    value={year}
                                    className="h-10"
                                >
                                    {year}
                                </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="director">
                        Director<span className="text-red-500">*</span>
                    </Label>
                    <Input id="director" name="director" type="name" placeholder="Enter Director Name" className="h-10" />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="genre">
                            Genre<span className="text-red-500">*</span>
                    </Label>

                    <Select name="genre">
                        <SelectTrigger className="w-full data-size-default:h-10 mb-0" size="default">
                            <SelectValue placeholder="Please Select a Genre" />
                        </SelectTrigger>
                        <SelectContent id="genre">
                            <SelectGroup>
                                {GENRES.map((genre) => (
                                <SelectItem
                                    key={`year-${genre}`}
                                    value={genre}
                                    className="h-10"
                                >
                                    {genre}
                                </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="rating">
                        Rating<span className="text-red-500">*</span>
                    </Label>
                    <Input 
                        id="rating"
                        name="rating"
                        type="number"
                        step="0.1"
                        min="0"
                        max="10"
                        placeholder="Enter IBDb Rating(ex: 7.8)"
                        className="h-10"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="runtime">
                        Runtime<span className="text-red-500">*</span>
                    </Label>
                    <Input 
                        id="runtime"
                        name="runtime"
                        type="number"
                        min="0"
                        max="1000"
                        placeholder="Enter Runtime in Minutes(ex: 120)"
                        className="h-10"
                    />
                </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="overview">
                        <Textarea 
                            id="overview"
                            name="overview"
                            placeholder="Enter Movie Overview"
                            className="h-24 w-full resize-none"
                        />
                    </Label>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="poster">
                        Poster<span className="text-red-500">*</span>
                    </Label>
                    <Input 
                        id="poster"
                        name="poster"
                        type="url"
                        placeholder="Enter Poster Image"
                        className="h-10"
                    />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="backdrop">
                        Background Cover URL<span className="text-red-500">*</span>
                    </Label>
                    <Input 
                        id="backdrop"
                        name="backdrop"
                        type="url"
                        placeholder="Enter Background Cover Image"
                        className="h-10"
                    />
                    </div>

                    <div className="space-y-2">
                    <Label htmlFor="status">
                            Status
                    </Label>

                    <Select name="status">
                        <SelectTrigger className="w-full data-size-default:h-10 mb-0" size="default">
                            <SelectValue placeholder="Please Select a status" />
                        </SelectTrigger>
                        <SelectContent id="status">
                            <SelectGroup>
                                {STATUSES.map((status) => (
                                <SelectItem
                                    key={`year-${status}`}
                                    value={status}
                                    className="h-10"
                                >
                                    {status}
                                </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                </div>

                <DialogFooter className="bg-white">
                    <Button
                        type="reset"
                        variant="outline"
                        size="lg"
                        className="min-w-25.5"
                        onClick={() => showDialog(false)}
                    >
                        Cancel
                    </Button>

                    <Button type="submit" size="lg" className="min-w-25.5">
                        Add Movie
                    </Button>
                        
                </DialogFooter>

        </form>
    )

}