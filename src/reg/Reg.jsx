import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './reg.css';

function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        const res = await fetch("/auth/registration", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();

        if (res.ok) {
            alert("Пользователь зарегистрирован");
            navigate("/login");
        } else {
            alert(data.message || "Ошибка регистрации");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="login-form">
            <h1 className="register-title">Register</h1>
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

            <button type="submit" className="register-button">Register</button>
            <button type="button" className="login-button" onClick={() => navigate("/login")}>
                Login
            </button>
        </form>
    );
}

export default Register;