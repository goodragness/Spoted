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

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmed = name.trim();
        if (!trimmed) return;
        // onCreate({ name: trimmed, description: description.trim() });
        // try sending an http request to the abckend so that it can creaate an actuall
        // folder and album data.
        try{
            const res = await fetch("http://localhost:4000/api/folders/create" , {
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({name:trimmed , desc:description.trim()}),
            });
            if (!res.ok){
                const data = await res.json().catch(()=> ({}));
                throw new Error(data.error || `Request failed (${res.status}`);
            }
            const folder = await res.json();
            onCreate({ name: folder.name, description: folder.desc });
        }
        catch (err){
            console.error("Failed to create a new folder", err);

        }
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
