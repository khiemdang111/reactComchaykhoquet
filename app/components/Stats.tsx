import {
  HiOutlineBanknotes,
  HiOutlineWallet,
  HiOutlineChartBar,
  HiCalendarDays,
} from "react-icons/hi2";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import api from "../api/api";

const tabs = [
  {
    key: "income",
    label: "Thu nhập",
    icon: HiOutlineBanknotes,
  },
  {
    key: "spending",
    label: "Chi tiêu",
    icon: HiOutlineWallet,
  },
  {
    key: "stats",
    label: "Thống kê",
    icon: HiOutlineChartBar,
  },
];

export default function Stats() {
  const activeTab = "stats";
  const [stats, setStats] = useState({
    revenue: 0,
    expense: 0,
    profit: 0,
    quantity: 0,
    orders: 0,
    comChay: 0,
    monThem: 0,
    tienComChay: 0,
    tienMonThem: 0,
    products: [],
  });

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const res = await api.get("/stats/today");
      console.log(res.data);
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-50 pb-28">
      <div className="mx-auto max-w-md px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-slate-800">Thống kê</h1>

          <p className="mt-1 text-lg text-slate-500">
            Theo dõi doanh thu hôm nay
          </p>
        </div>

        {/* Date */}
        <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-blue-100 p-3">
                <HiCalendarDays className="text-3xl text-blue-600" />
              </div>

              <div>
                <p className="text-sm text-slate-500">Ngày thống kê</p>

                <h2 className="text-2xl font-bold text-slate-800">
                  {new Date().toLocaleDateString("vi-VN")}
                </h2>
              </div>
            </div>

            {/* <button className="rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600">
              Đổi ngày
            </button> */}
          </div>
        </div>

        {/* Cards */}
        <div className="mt-5 grid grid-cols-2 gap-4">
          <div className="rounded-3xl bg-gradient-to-br from-green-400 to-emerald-500 p-5 text-white shadow-lg">
            <p className="text-lg opacity-90">Thu nhập</p>

            <h2 className="mt-4 text-3xl font-bold">
              <p>{(stats.revenue ?? 0).toLocaleString("vi-VN")} đ</p>
            </h2>
          </div>

          {/* <div className="rounded-3xl bg-gradient-to-br from-red-400 to-rose-500 p-5 text-white shadow-lg">
            <p className="text-lg opacity-90">Chi tiêu</p>

            <h2 className="mt-4 text-3xl font-bold">
              {(stats.expense ?? 0).toLocaleString("vi-VN")}đ
            </h2>
          </div> */}
          <div className="rounded-3xl bg-gradient-to-br from-red-400 to-rose-500 p-5 text-white shadow-lg">
            <p className="text-lg opacity-90">Tổng</p>

            <h2 className="mt-3 text-4xl font-extrabold">
            {stats.quantity} phần
          </h2>
          </div>
        </div>

        {/* Profit */}
        {/* <div className="mt-5 rounded-3xl bg-gradient-to-r from-orange-400 to-amber-500 p-6 text-white shadow-lg">
          <p className="text-lg opacity-90">Lợi nhuận</p>

          <h2 className="mt-3 text-4xl font-extrabold">
            {(stats.profit ?? 0).toLocaleString("vi-VN")}đ
          </h2>
        </div> */}

        {/* Total Sold */}
        {/* <div className="mt-5 rounded-3xl bg-gradient-to-r from-sky-500 to-cyan-500 p-6 text-white shadow-lg">
          <p className="text-lg opacity-90">Tổng số bán</p>

          
        </div> */}
        <div className="mt-5 grid grid-cols-2 gap-4">
          <div className="rounded-3xl bg-gradient-to-r from-orange-400 to-orange-500 p-5 text-white shadow-lg">
            <p className="text-lg opacity-80">Cơm cháy</p>

            <h2 className="mt-3 text-3xl font-bold">
              {(stats.tienComChay ?? 0).toLocaleString("vi-VN")}đ
            </h2>
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-purple-500 to-violet-600 p-5 text-white shadow-lg">
            <p className="text-lg opacity-80">Món thêm</p>

            <h2 className="mt-3 text-3xl font-bold">
              {(stats.tienMonThem ?? 0).toLocaleString("vi-VN")}đ
            </h2>
          </div>
        </div>
        {/* Table */}
        <div className="mt-6 rounded-3xl bg-white shadow-xl ring-1 ring-slate-100">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="text-2xl font-bold text-slate-800">
              Thống kê theo giá
            </h2>
          </div>

          <div className="divide-y divide-slate-100">
            {(stats.products ?? []).map((item: any, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-6 py-5 hover:bg-slate-50"
              >
                <div>
                  <p className="text-lg font-bold text-slate-700">
                    {item.name}
                  </p>

                  <p className="text-sm text-slate-400">
                    {/* {Number(item.price).toLocaleString("vi-VN")}đ */}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-bold text-blue-600">
                    {item.quantity} phần
                  </p>

                  <p className="text-green-600 font-semibold">
                   {(Number(item.price) * Number(item.quantity)).toLocaleString("vi-VN")}đ
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-md justify-around py-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                className={`flex flex-col items-center transition ${
                  isActive
                    ? "scale-105 text-blue-600"
                    : "text-slate-500 hover:text-blue-500"
                }`}
              >
                <div
                  className={`rounded-2xl p-3 ${isActive ? "bg-blue-100" : ""}`}
                >
                  <Icon className="text-3xl" />
                </div>

                <span className="mt-1 text-sm font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <Footer />
    </div>
  );
}
