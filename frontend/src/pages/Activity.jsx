const activities = [

    {
        title: "Created Project",
        time: "2 min ago"
    },

    {
        title: "Completed Task",
        time: "10 min ago"
    },

    {
        title: "Assigned Task",
        time: "1 hour ago"
    },

    {
        title: "Joined Project",
        time: "Yesterday"
    }

];

const Activity = () => {

    return (

        <div>

            <h1 className="text-4xl font-bold mb-8">

                Activity Timeline

            </h1>

            <div className="bg-white rounded-xl shadow p-8">

                {

                    activities.map((activity,index)=>(

                        <div

                            key={index}

                            className="border-l-4 border-blue-600 pl-6 mb-8"

                        >

                            <h2 className="font-bold text-xl">

                                {activity.title}

                            </h2>

                            <p className="text-gray-500">

                                {activity.time}

                            </p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

};

export default Activity;