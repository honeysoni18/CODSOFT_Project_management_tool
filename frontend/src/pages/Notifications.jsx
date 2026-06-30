const Notifications = () => {

    const notifications=[

        "Task assigned to you",

        "Project deadline tomorrow",

        "Task completed",

        "New member joined project"

    ];

    return(

        <div>

            <h1 className="text-4xl font-bold mb-8">

                Notifications

            </h1>

            <div className="bg-white rounded-xl shadow">

                {

                    notifications.map((item,index)=>(

                        <div

                            key={index}

                            className="p-5 border-b"

                        >

                            {item}

                        </div>

                    ))

                }

            </div>

        </div>

    )

}

export default Notifications;