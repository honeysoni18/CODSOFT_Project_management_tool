import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const ThemeToggle = () => {

    const {

        darkMode,

        toggleTheme

    } = useTheme();

    return (

        <button

            onClick={toggleTheme}

            className="p-2 rounded-lg bg-slate-200"

        >

            {

                darkMode

                ?

                <Sun />

                :

                <Moon />

            }

        </button>

    );

};

export default ThemeToggle;