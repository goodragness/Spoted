import { useState } from "react";
import type { FormEvent } from "react";

type CreateNewFolderWindowProps = {
    onCreate: (folder: { name: string; description: string }) => void;
    onAddAlbum: () => void;
    onCancel: () => void;
};

function CreateNewFolderWindow({ onCreate, onAddAlbum, onCancel }: CreateNewFolderWindowProps) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmed = name.trim();
        if (!trimmed) return;
        onCreate({ name: trimmed, description: description.trim() });
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>New Folder</h2>

            <div>
                <label htmlFor="folder-name">Name:</label>
                <input
                    id="folder-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoFocus
                    required
                />
            </div>

            <div>
                <label htmlFor="folder-description">Desc:</label>
                <textarea
                    id="folder-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <div>
                <button type="button" onClick={onAddAlbum}>
                    Add album
                </button>
            </div>

            <div>
                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
                <button type="submit" disabled={!name.trim()}>
                    Create
                </button>
            </div>
        </form>
    );
}

export default CreateNewFolderWindow;
