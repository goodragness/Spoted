import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

// imorting functions from all the files

import Gallary from "./pages/Gallary";
import AlbumPage from "./pages/AlbumPage";

function App() {
    return (
        <div className="app-shell">
            <BrowserRouter>
                <div className="page">
                    <Routes>
                        <Route
                            path="/"
                            element={<Gallary/>}/>
                        <Route
                            path="/albums/:albumId"
                            element={<AlbumPage/>}/>
                    </Routes>
                </div>
            </BrowserRouter>
        </div>
    )
}

export default App;
