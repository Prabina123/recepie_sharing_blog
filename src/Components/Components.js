import {BrowserRouter as Router, Routes, Route, Navigate} from "react-router-dom";
import Auth from "./Auth/Auth";
import AuthRegister from "./Auth/AuthRegister";
import AuthLogin from "./Auth/AuthLogin";

const Components = () => {
    return (
        <Router>
            <Routes>
                <Route path="/auth" element={<Auth />} />
                <Route path="/register" element={<AuthRegister />} />
                <Route path="/login" element={<AuthLogin />} />
                <Route path="*" element={<Navigate to="/auth" replace />}/>
            </Routes>
        </Router>
    )
}

export default Components;