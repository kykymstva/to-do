import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import ToDoList from "./ToDoList.jsx";
import Login from "./login/Login.jsx";
import Reg from "./reg/Reg.jsx";

function App(){
    const [token, setToken] = useState(localStorage.getItem("token") || null);

    const handleLogin = (newToken) => {
        localStorage.setItem("token", newToken);
        setToken(newToken);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        setToken(null);
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route 
                    path="/login" 
                    element={token ? <Navigate to="/todo" /> : <Login onLogin={handleLogin} />}
                />
                <Route 
                    path="/register" 
                    element={token ? <Navigate to="/todo" /> : <Reg />}
                />
                <Route 
                    path="/todo" 
                    element={token ? <ToDoList token={token} onLogout={handleLogout} /> : <Navigate to="/login" />}
                />
                <Route path="/" element={<Navigate to={token ? "/todo" : "/login"} />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App