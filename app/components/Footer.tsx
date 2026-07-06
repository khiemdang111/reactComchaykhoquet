import {
  HiOutlineBanknotes,
  HiOutlineWallet,
  HiOutlineChartBar,
} from "react-icons/hi2";

import { useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menus = [
    {
      key: "income",
      label: "Thu nhập",
      icon: HiOutlineBanknotes,
      path: "/",
    },
    {
      key: "expense",
      label: "Chi tiêu",
      icon: HiOutlineWallet,
      path: "/spending",
    },
    {
      key: "stats",
      label: "Thống kê",
      icon: HiOutlineChartBar,
      path: "/stats",
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t border-zinc-200 bg-white px-4 py-3 shadow-lg">
      <div className="mx-auto flex max-w-md items-center justify-around">
        {menus.map((menu) => {
          const Icon = menu.icon;

          const isActive = location.pathname === menu.path;

          return (
            <button
              key={menu.key}
              onClick={() => navigate(menu.path)}
              className={`flex flex-col items-center rounded-2xl px-4 py-2 transition-all duration-200 ${
                isActive
                  ? "bg-cyan-100 text-cyan-600"
                  : "text-zinc-500 hover:text-cyan-600"
              }`}
            >
              <Icon className="text-2xl" />

              <span className="mt-1 text-sm font-medium">
                {menu.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Footer;