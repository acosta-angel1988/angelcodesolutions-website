// React Router imports
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Page imports
import Home from "./pages/Home";

// Main application component
const App = () => {
    return (
        <BrowserRouter>
            <Routes>

                {/* Home Page */}
                <Route path="/" element={<Home />} />

            </Routes>
        </BrowserRouter>
    );
};

// Export application
export default App;
