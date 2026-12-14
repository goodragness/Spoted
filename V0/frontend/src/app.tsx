import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

// imorting functions from all the files

import Gallary from "./pages/Gallary";

function App() {
    return (
        <div className="app-shell">
            <BrowserRouter>
                <div className="page">
                    <Routes>
                        <Route
                            path="/"
                            element={<Gallary/>}/>
                    </Routes>
                </div>
            </BrowserRouter>
        </div>
    )
}

export default App;
