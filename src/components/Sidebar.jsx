import React from "react";
import { Link, useLocation } from "react-router";
import RouteNames from "../utils/routing/RouteNames";
import { useNavigate } from "react-router";
// React Icons
import { AiOutlineLogout } from "react-icons/ai";
import { LuLayoutDashboard } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa6";

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      path: RouteNames.catalogProducts,
      label: "Catalog Products",
      icon: <LuLayoutDashboard className="text-[20px]"/>,
    },
    {
      path: RouteNames.orders,
      label: "Orders",
      icon: <FaRegUser className="text-[18px]"/>,
    },
  ];

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Overlay for mobile/tablet */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          sidebar fixed top-0 left-0 h-screen bg-primary text-white overflow-y-auto z-50
          transition-transform duration-300 ease-in-out lg:shadow-lg shadow-gray-200
          w-[180px] lg:w-[155px]
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="flex flex-col justify-between h-screen">
          {/* Menu Items */}
          <nav>
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex flex-col items-center gap-3 px-2 py-7 transition-all duration-200 ${
                  isActive(item.path)
                    ? "bg-menuActiveColor text-white shadow-md"
                    : "hover:bg-menuActiveColor/50"
                }`}
              >
                {item.icon}
                <span className="font-medium text-[14px]">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
