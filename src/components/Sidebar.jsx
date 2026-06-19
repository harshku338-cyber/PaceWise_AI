import {
  Home,
  Bot,
  Route,
  Target,
  Brain,
  FileText,
  BarChart3,
  Briefcase,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: <Home size={20} />, path: "/" },
    { name: "AI Teacher", icon: <Bot size={20} />, path: "/teacher" },
    { name: "Learning Path", icon: <Route size={20} />, path: "/path" },
    { name: "Gap Analysis", icon: <Target size={20} />, path: "/gap" },
    { name: "Adaptive Quiz", icon: <Brain size={20} />, path: "/quiz" },
    { name: "Smart Notes", icon: <FileText size={20} />, path: "/notes" },
    { name: "Analytics", icon: <BarChart3 size={20} />, path: "/analytics" },
    { name: "Placement Prep", icon: <Briefcase size={20} />, path: "/placement" },
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-top">
        <div className="logo-box">
          🚀
        </div>

        <div>
          <h2>PaceWise AI</h2>
          <small>Learn Smarter</small>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active-link"
                : "sidebar-link"
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">

        <div className="profile-card">

          <div className="profile-avatar">
            H
          </div>

          <div>
            <h4>Harsh</h4>
            <small>Student</small>
          </div>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;