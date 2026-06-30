import { useTheme } from "../context/ThemeContext";

const Settings = () => {

    const { darkMode, toggleTheme } = useTheme();

    return (

        <div className="max-w-3xl">

            <h1 className="text-4xl font-bold mb-8">

                Settings

            </h1>

            <div className="bg-white rounded-xl shadow-lg p-8">

                <div className="flex justify-between items-center">

                    <div>

                        <h2 className="text-2xl font-bold">

                            Dark Mode

                        </h2>

                        <p className="text-gray-500 mt-2">

                            Switch between light and dark theme.

                        </p>

                    </div>

                    <button

                        onClick={toggleTheme}

                        className={`w-20 h-10 rounded-full transition-all ${
                            darkMode
                                ? "bg-green-500"
                                : "bg-gray-300"
                        }`}

                    >

                        <div

                            className={`bg-white h-8 w-8 rounded-full transition-all ${
                                darkMode
                                    ? "translate-x-10"
                                    : "translate-x-1"
                            }`}

                        ></div>

                    </button>

                </div>

            </div>

        </div>

    );

};

export default Settings;