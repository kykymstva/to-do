import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './index.css';

function Login({ onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        const res = await fetch("/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();

        if (res.ok) {
            onLogin(data.token);
            navigate("/todo");
        } else {
            alert(data.message);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="login-form">
            <h1 className="login-title">Login</h1>
            <input
                className="login-input"
                placeholder="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                type="password"
                className="login-input"
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" className="login-button">Login</button>
            <button type="button" className="register-button" onClick={() => navigate("/register")}> 
                Register
            </button>
        </form>
    );
}

export default Login;