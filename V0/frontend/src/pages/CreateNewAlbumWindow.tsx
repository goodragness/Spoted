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

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmed = name.trim();
        if (!trimmed) return;
        onCreate({
            id: crypto.randomUUID(),
            name: trimmed,
            description: description.trim(),
            folderId,
        });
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
w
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
