import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Register = () => {

    const navigate = useNavigate();

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const register = async (e) => {

        e.preventDefault();

        try {

            await API.post("/auth/register", {

                name,

                email,

                password

            });

            alert("Registration Successful");

            navigate("/login");

        }

        catch (err) {

            alert(err.response?.data?.message || "Registration Failed");

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100">

            <form
                onSubmit={register}
                className="bg-white p-10 rounded-xl shadow-lg w-[420px]"
            >

                <h1 className="text-3xl font-bold mb-8">

                    Register

                </h1>

                <input
                    className="w-full border p-3 rounded mb-4"
                    placeholder="Name"
                    onChange={(e)=>setName(e.target.value)}
                />

                <input
                    className="w-full border p-3 rounded mb-4"
                    placeholder="Email"
                    onChange={(e)=>setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="w-full border p-3 rounded mb-6"
                    placeholder="Password"
                    onChange={(e)=>setPassword(e.target.value)}
                />

                <button className="bg-blue-600 text-white w-full py-3 rounded">

                    Register

                </button>

            </form>

        </div>

    );

};

export default Register;