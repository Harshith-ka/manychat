import { Search, Bell, Settings, ChevronDown } from "lucide-react";
import "./layout.css";

export function TopBar() {
  return (
    <header className="topbar glass">
      <div className="search-bar">
        <Search size={18} className="icon-dim" />
        <input type="text" placeholder="Search automation, flows, leads..." />
      </div>
      
      <div className="topbar-actions">
        <button className="icon-btn">
          <Bell size={20} />
          <div className="notification-dot"></div>
        </button>
        <button className="icon-btn">
          <Settings size={20} />
        </button>
        
        <div className="user-profile">
          <div className="user-info">
            <span className="name">Alex Rivers</span>
            <span className="role">Creator Admin</span>
          </div>
          <div className="avatar">AR</div>
          <ChevronDown size={16} color="var(--text-dim)" />
        </div>
      </div>
    </header>
  );
}
