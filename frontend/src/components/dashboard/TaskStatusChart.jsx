import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";

const COLORS = [

    "#3B82F6",

    "#F59E0B",

    "#8B5CF6",

    "#10B981"

];

const TaskStatusChart = ({ stats }) => {

    const data = [

        {

            name: "Todo",

            value: stats.pendingTasks

        },

        {

            name: "Completed",

            value: stats.completedTasks

        },

        {

            name: "Today's",

            value: stats.todayTasks

        },

        {

            name: "Overdue",

            value: stats.overdueTasks

        }

    ];

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-2xl font-bold mb-5">

                Task Status

            </h2>

            <ResponsiveContainer

                width="100%"

                height={300}

            >

                <PieChart>

                    <Pie

                        data={data}

                        dataKey="value"

                        outerRadius={100}

                    >

                        {

                            data.map((entry, index)=>(

                                <Cell

                                    key={index}

                                    fill={COLORS[index]}

                                />

                            ))

                        }

                    </Pie>

                    <Tooltip/>

                    <Legend/>

                </PieChart>

            </ResponsiveContainer>

        </div>

    );

};

export default TaskStatusChart;