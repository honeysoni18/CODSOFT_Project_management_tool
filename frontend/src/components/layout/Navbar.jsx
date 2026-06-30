import { Bell, Search, UserCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {

    const { logout } = useAuth();

    return (

        <header className="bg-white px-8 py-4 shadow flex justify-between items-center">

            <h2 className="text-2xl font-bold text-blue-600">

                TaskFlow

            </h2>

            <div className="flex items-center gap-5">

                <div className="relative">

                    <Search
                        className="absolute left-3 top-3 text-gray-400"
                        size={18}
                    />

                    <input

                        placeholder="Search"

                        className="border rounded-lg pl-10 py-2 w-72"

                    />

                </div>

                <Bell size={24} />

                <UserCircle size={34} />

                <ThemeToggle />

                <button

                    onClick={logout}

                    className="bg-red-500 text-white px-4 py-2 rounded"

                >

                    Logout

                </button>

            </div>

        </header>

    );

};

export default Navbar;