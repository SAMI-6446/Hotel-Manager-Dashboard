import { Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  DoorOpen,
  CalendarCheck,
  Users,
  UserCog,
  DollarSign,
  MessageSquare,
  Hotel,
} from "lucide-react";

const menuItems = [
  { path: "/", label: "Dashboard Overview", icon: LayoutDashboard },
  { path: "/rooms", label: "Room Management", icon: DoorOpen },
  { path: "/reservations", label: "Reservation Management", icon: CalendarCheck },
  { path: "/guests", label: "Guest Management", icon: Users },
  { path: "/staff", label: "Staff Management", icon: UserCog },
  { path: "/finance", label: "Finance", icon: DollarSign },
  { path: "/feedback", label: "Feedback", icon: MessageSquare },
];

interface SidebarProps {
  isOpen: boolean;
}

export function Sidebar({ isOpen }: SidebarProps) {
  const location = useLocation();

  return (
    <aside
      className={`bg-gradient-to-b from-blue-900 to-blue-950 dark:from-slate-900 dark:to-slate-950 text-white flex flex-col transition-all duration-300 ${
        isOpen ? "w-64" : "w-0 overflow-hidden"
      }`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-blue-800 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 dark:bg-blue-600 p-2 rounded-lg">
            <Hotel className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">HotelPro</h1>
            <p className="text-xs text-blue-300 dark:text-slate-400">Manager Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? "bg-blue-600 dark:bg-blue-600 text-white shadow-lg"
                  : "text-blue-100 dark:text-slate-300 hover:bg-blue-800/50 dark:hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-blue-800 dark:border-slate-700">
        <div className="text-xs text-blue-300 dark:text-slate-400 text-center">
          © 2026 HotelPro System
        </div>
      </div>
    </aside>
  );
}