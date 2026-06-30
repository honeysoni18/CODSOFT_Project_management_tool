const StatCard = ({ title, value, color }) => {

    return (

        <div

            className="rounded-xl shadow-lg p-6 text-white"

            style={{

                background:color

            }}

        >

            <h2 className="text-lg">

                {title}

            </h2>

            <p className="text-4xl font-bold mt-4">

                {value}

            </p>

        </div>

    );

};

export default StatCard;