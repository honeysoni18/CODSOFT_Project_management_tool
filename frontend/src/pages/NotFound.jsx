import { Link } from "react-router-dom";

const NotFound = () => {

    return (

        <div className="flex flex-col justify-center items-center h-screen">

            <h1 className="text-8xl font-bold">

                404

            </h1>

            <p className="text-2xl mt-5">

                Page Not Found

            </p>

            <Link

                to="/dashboard"

                className="bg-blue-600 text-white px-6 py-3 rounded mt-8"

            >

                Back To Dashboard

            </Link>

        </div>

    );

};

export default NotFound;