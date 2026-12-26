'use client'
import { useState } from "react"
import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import AddMovieForm from "./add-movie-form";

export default function AddMovieDialog() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            {/* <DialogTrigger>
                <Button size="lg" className="rounded-md has-[>svg]:px-3 gap-2">
                    <PlusIcon className="size-4" />
                        Add Movie
                </Button>
            </DialogTrigger> */}
            <DialogTrigger
              render={<Button size="lg" className="rounded-md has-[>svg]:px-3 gap-2" />}
            >
              <PlusIcon className="size-4" />
              Add Movie
            </DialogTrigger>

            <DialogContent className="sm:max-w-150 w-full p-6">
                <DialogHeader>
                    <DialogTitle className="text-lg fond-semibold">
                        Add New Movie
                    </DialogTitle>
                    <DialogDescription>
                        Fill in the details below to add a new movie to your catalog
                    </DialogDescription>
                </DialogHeader>

                <AddMovieForm showDialog={setIsOpen} />

            </DialogContent>

        </Dialog>
    )

}