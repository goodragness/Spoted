import { useState } from "react";
import { Link } from "react-router-dom";
import type { Folder } from "../types/folder";
import type { Album } from "../types/album";
import CreateWindow from "./createWindow";
import CreateNewFolderWindow from "./CreateNewFolderWindow";
import CreateNewAlbumWindow from "./CreateNewAlbumWindow";

type View = "folders" | "albums";
// Which popup is open; null means none.
type Popup = "create" | "folder" | "album" | null;

function Gallary() {
    const [folders, setFolders] = useState<Folder[]>([]);
    const [albums, setAlbums] = useState<Album[]>([]);
    const [view, setView] = useState<View>("folders");
    const [popup, setPopup] = useState<Popup>(null);

    return (
        <div>
            <div>
                <button
                    type="button"
                    onClick={() => setView("folders")}
                    aria-pressed={view === "folders"}
                >
                    Folders
                </button>
                <button
                    type="button"
                    onClick={() => setView("albums")}
                    aria-pressed={view === "albums"}
                >
                    Albums
                </button>
            </div>

            <div>
                <button type="button" onClick={() => setPopup("create")}>
                    Create
                </button>
                <button type="button" disabled>
                    Edit
                </button>
            </div>

            {popup === "create" && (
                <CreateWindow
                    onChooseFolder={() => setPopup("folder")}
                    onChooseAlbum={() => setPopup("album")}
                    onClose={() => setPopup(null)}
                />
            )}

            {popup === "folder" && (
                <div role="dialog" aria-modal="true">
                    <CreateNewFolderWindow
                        onCreate={({ name }) => {
                            setFolders((prev) => [...prev, { id: crypto.randomUUID(), name }]);
                            setPopup(null);
                        }}
                        onAddAlbum={() => {}}
                        onCancel={() => setPopup(null)}
                    />
                </div>
            )}

            {popup === "album" && (
                <div role="dialog" aria-modal="true">
                    <CreateNewAlbumWindow
                        onCreate={(album) => {
                            setAlbums((prev) => [...prev, album]);
                            setPopup(null);
                        }}
                        onBack={() => setPopup("create")}
                    />
                </div>
            )}

            {view === "folders" ? (
                folders.length === 0 ? (
                    <p>No folders yet.</p>
                ) : (
                    <ul>
                        {folders.map((folder) => (
                            <li key={folder.id}>{folder.name}</li>
                        ))}
                    </ul>
                )
            ) : albums.length === 0 ? (
                <p>No albums yet.</p>
            ) : (
                <ul>
                    {albums.map((album) => {
                        // each album is shown as its URL, e.g. http://localhost:5173/albums/3
                        const path = `/albums/${album.id}`;
                        return (
                            <li key={album.id}>
                                <Link to={path}>{window.location.origin + path}</Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

export default Gallary;
