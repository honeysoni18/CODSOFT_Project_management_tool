import {

BarChart,

Bar,

XAxis,

YAxis,

Tooltip,

ResponsiveContainer

} from "recharts";

const ProjectChart = ({ stats }) => {

    const data = [

        {

            name:"Projects",

            total:stats.totalProjects

        },

        {

            name:"Tasks",

            total:stats.totalTasks

        },

        {

            name:"Completed",

            total:stats.completedTasks

        }

    ];

    return(

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-2xl font-bold mb-5">

                Overview

            </h2>

            <ResponsiveContainer

                width="100%"

                height={300}

            >

                <BarChart data={data}>

                    <XAxis dataKey="name"/>

                    <YAxis/>

                    <Tooltip/>

                    <Bar

                        dataKey="total"

                        fill="#2563eb"

                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    )

}

export default ProjectChart;