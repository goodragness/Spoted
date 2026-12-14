type CreateWindowProps = {
    onChooseFolder: () => void;
    onChooseAlbum: () => void;
    onClose: () => void;
};

function CreateWindow({ onChooseFolder, onChooseAlbum, onClose }: CreateWindowProps) {
    return (
        <div role="dialog" aria-modal="true">
            <h2>Create a new</h2>
            <button type="button" onClick={onChooseFolder}>
                Folder
            </button>
            <button type="button" onClick={onChooseAlbum}>
                Album
            </button>
            <div>
                <button type="button" onClick={onClose}>
                    Cancel
                </button>
            </div>
        </div>
    );
}

export default CreateWindow;
