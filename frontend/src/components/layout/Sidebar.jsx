import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { History } from "lucide-react";
import { Bell } from "lucide-react";
import { Calendar } from "lucide-react";

const Sidebar = () => {
  const menu = [
    {
      title: "Calendar",

      icon: <Calendar size={20} />,

      path: "/calendar",
    },
    {
      title: "Notifications",

      icon: <Bell size={20} />,

      path: "/notifications",
    },

    {
      title: "Activity",

      icon: <History size={20} />,

      path: "/activity",
    },

    {
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/dashboard",
    },

    {
      title: "Projects",
      icon: <FolderKanban size={20} />,
      path: "/projects",
    },

    {
      title: "Task Board",
      icon: <ListTodo size={20} />,
      path: "/tasks",
    },

    {
      title: "Profile",
      icon: <User size={20} />,
      path: "/profile",
    },

    {
      title: "Settings",
      icon: <Settings size={20} />,
      path: "/settings",
    },
  ];

  return (
    <aside className="w-64 hidden md:block bg-slate-900 text-white flex flex-col">
      <div className="text-center text-3xl font-bold py-8 border-b border-slate-700">
         TaskFlow
      </div>

      <nav className="flex-1 mt-5">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-4 transition-all ${
                isActive ? "bg-blue-600" : "hover:bg-slate-800"
              }`
            }
          >
            {item.icon}

            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>

      <button className="flex items-center gap-3 p-5 hover:bg-red-600 transition">
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
