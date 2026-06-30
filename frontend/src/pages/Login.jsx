import { useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const { data } = await API.post("/auth/login", {

                email,

                password

            });

            login(data.user, data.token);

            navigate("/dashboard");

        }

        catch (err) {

            alert(err.response?.data?.message || "Login Failed");

        }

    };

    return (

        <div className="min-h-screen flex justify-center items-center bg-slate-100">

            <form
                onSubmit={handleLogin}
                className="bg-white shadow-lg rounded-xl p-10 w-[400px]"
            >

                <h1 className="text-3xl font-bold mb-8 text-center">

                    Login

                </h1>

                <input

                    type="email"

                    placeholder="Email"

                    className="w-full border p-3 rounded mb-4"

                    onChange={(e) => setEmail(e.target.value)}

                />

                <input

                    type="password"

                    placeholder="Password"

                    className="w-full border p-3 rounded mb-6"

                    onChange={(e) => setPassword(e.target.value)}

                />

                <button

                    className="w-full bg-blue-600 text-white py-3 rounded-lg"

                >

                    Login

                </button>

            </form>

        </div>

    );

};

export default Login;