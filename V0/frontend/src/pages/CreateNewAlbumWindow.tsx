import { useState } from "react";
import type { FormEvent } from "react";
import type { Album } from "../types/album";

type CreateNewAlbumWindowProps = {
    // Folder the new album goes into; null means it is not in any folder.
    folderId?: string | null;
    onCreate: (album: Album) => void;
    onBack: () => void;
};

function CreateNewAlbumWindow({ folderId = null, onCreate, onBack }: CreateNewAlbumWindowProps) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmed = name.trim();
        if (!trimmed) return;

    //     sending an http request to the endpoint via the registed route in the server
        try{
            const res = await fetch("http://localhost:4000/api/albums/create", {
                method:"POST",
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({name:trimmed , desc:description.trim()}),
            });

        //     if somethign breaks and the backend throws an error:
        //     then capturing the error and throwing it to teh catch block
            if(!res.ok){
                // getting teh data from teh abckend's response

                //     throwing the error after abstracting the error form the body:
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error || `Request failed (${res.status})`);

                console.log("Error creating new album");
            }
            const album = await res.json();
            // use the album the backend saved, so the id matches the database (AID)
            onCreate({
                id: String(album.id),
                name: album.name,
                description: album.desc,
                folderId,
            });
        }
        catch (err){
            console.log("Error creating new album ",err);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>New Album</h2>

            <div>
                <label htmlFor="album-name">Name:</label>
                <input
                    id="album-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoFocus
                    required
                />
            </div>

            <div>
                <label htmlFor="album-description">Description:</label>
                <textarea
                    id="album-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <div>
                <button type="button" onClick={onBack}>
                    Back
                </button>
                <button type="submit" disabled={!name.trim()}>
                    Create
                </button>
            </div>
        </form>
    );
}

export default CreateNewAlbumWindow;
