import { useEffect, useState } from "react";
import { dashboardStats } from "../services/dashboardService";
import StatCard from "../components/dashboard/StatCard";
import TaskStatusChart from "../components/dashboard/TaskStatusChart";

import ProjectChart from "../components/dashboard/ProjectChart";

const Dashboard = () => {

    const [stats, setStats] = useState({

        totalProjects: 0,

        totalTasks: 0,

        completedTasks: 0,

        pendingTasks: 0,

        overdueTasks: 0,

        todayTasks: 0,

        completionRate: 0

    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const data = await dashboardStats();

            setStats(data.stats);

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="text-2xl text-center mt-20">

                Loading Dashboard...

            </div>

        );

    }

    return (

        <div>

            <h1 className="text-4xl font-bold mb-8">

                Dashboard

            </h1>

            <div className="grid grid-cols-3 gap-6">

                <StatCard
                    title="Projects"
                    value={stats.totalProjects}
                    color="#2563eb"
                />

                <StatCard
                    title="Tasks"
                    value={stats.totalTasks}
                    color="#16a34a"
                />

                <StatCard
                    title="Completed"
                    value={stats.completedTasks}
                    color="#9333ea"
                />

                <StatCard
                    title="Pending"
                    value={stats.pendingTasks}
                    color="#f59e0b"
                />

                <StatCard
                    title="Overdue"
                    value={stats.overdueTasks}
                    color="#dc2626"
                />

                <StatCard
                    title="Today's Tasks"
                    value={stats.todayTasks}
                    color="#0891b2"
                />

            </div>
{/* 
            <div className="bg-white mt-10 p-6 rounded-xl shadow">

                <h2 className="text-2xl font-bold mb-4">

                    Completion Rate

                </h2>

                <div className="w-full bg-gray-200 rounded-full h-5">

                    <div

                        className="bg-green-500 h-5 rounded-full"

                        style={{

                            width: `${stats.completionRate}%`

                        }}

                    ></div>

                </div>

                <p className="mt-3 text-lg">

                    {stats.completionRate}% Completed

                </p>

            </div> */}

            <div className="grid grid-cols-2 gap-8 mt-10">

    <TaskStatusChart

        stats={stats}

    />

    <ProjectChart

        stats={stats}

    />

</div>


            <div className="bg-white mt-10 p-6 rounded-xl shadow">

                <h2 className="text-2xl font-bold mb-4">

                    Completion Rate

                </h2>

                <div className="w-full bg-gray-200 rounded-full h-5">

                    <div

                        className="bg-green-500 h-5 rounded-full"

                        style={{

                            width: `${stats.completionRate}%`

                        }}

                    ></div>

                </div>

                <p className="mt-3 text-lg">

                    {stats.completionRate}% Completed

                </p>

            </div>

        </div>

    );

};

export default Dashboard;