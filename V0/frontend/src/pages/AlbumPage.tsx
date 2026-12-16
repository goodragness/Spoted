import { Link, useParams } from "react-router-dom";
import {useRef} from "react";
import type {ChangeEvent} from "react";

// The page an album's URL opens (/albums/:albumId).
// For now it only shows which album was opened; the album's details
// and photos will come here once the backend has GET endpoints for them.
function AlbumPage() {
     //albumId is somethign which the route will carry
    // from teh previous page to this page.
    // so we don't ahve to store anything in the backend
    // data is passed among files in frontend (among themselves)

    const { albumId } = useParams();
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
        <div>
            <Link to="/">Back</Link>
            <h2>Album {albumId}</h2>
            <button >
                add photos
            </button>
            <input
                ref={fileInputRef}
                type="file" //the pciker will only be able to pick data which are files
                accept="image/*" //the picker shows only images that's it/ nothing else, no word docs.
                multiple  // the user will be able to pick more than one photo
                hidden //
                // onChange={handleFileSelected}
            />
        </div>
    );
}

export default AlbumPage;
