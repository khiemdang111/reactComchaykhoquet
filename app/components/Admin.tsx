import {
  HiOutlineBanknotes,
  HiOutlineWallet,
  HiOutlineChartBar,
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

  const today = new Date();

  const currentDay = today.toISOString().split("T")[0];

  const currentMonth = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}`;

  const [filterType, setFilterType] = useState("day");

  const [filterValue, setFilterValue] = useState(currentDay);

  const [loading, setLoading] = useState(false);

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
    products: [] as any[],
  });

  useEffect(() => {
    loadStats();
  }, [filterType, filterValue]);

  async function loadStats() {
    try {
      setLoading(true);

      const res = await api.get("/stats/today", {
        params: {
          type: filterType,
          value: filterValue,
        },
      });

      setStats({
        revenue: res.data.revenue ?? 0,
        expense: res.data.expense ?? 0,
        profit: res.data.profit ?? 0,
        quantity: res.data.quantity ?? 0,
        orders: res.data.orders ?? 0,
        comChay: res.data.comChay ?? 0,
        monThem: res.data.monThem ?? 0,
        tienComChay: res.data.tienComChay ?? 0,
        tienMonThem: res.data.tienMonThem ?? 0,
        products: res.data.products ?? [],
      });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  function changeType(type: string) {
    setFilterType(type);

    if (type === "day") {
      setFilterValue(currentDay);
    }

    if (type === "month") {
      setFilterValue(currentMonth);
    }

    if (type === "week") {
      const now = new Date();
      const first = new Date(now.getFullYear(), 0, 1);
      const week = Math.ceil(
        ((Number(now) - Number(first)) / 86400000 + first.getDay() + 1) / 7
      );

      setFilterValue(
        `${now.getFullYear()}-W${String(week).padStart(2, "0")}`
      );
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 pb-28">
      <div className="mx-auto max-w-md px-4 py-6">

        <h1 className="text-4xl font-bold text-slate-800">
          Thống kê
        </h1>

        <p className="text-slate-500 mt-1">
          Báo cáo doanh thu
        </p>

        {/* Filter */}

        <div className="mt-6 rounded-3xl bg-white p-5 shadow">

          <div className="grid grid-cols-3 gap-2">

            <button
              onClick={() => changeType("day")}
              className={`rounded-xl py-2 font-semibold ${
                filterType === "day"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-400"
              }`}
            >
              Ngày
            </button>

            <button
              onClick={() => changeType("week")}
              className={`rounded-xl py-2 font-semibold ${
                filterType === "week"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-400"
              }`}
            >
              Tuần
            </button>

            <button
              onClick={() => changeType("month")}
              className={`rounded-xl py-2 font-semibold ${
                filterType === "month"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-400"
              }`}
            >
              Tháng
            </button>

          </div>

          <div className="mt-4">

            {filterType === "day" && (
              <input
                type="date"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                className="w-full text-black rounded-xl border p-3"
              />
            )}

            {filterType === "week" && (
              <input
                type="week"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                className="w-full text-black rounded-xl border p-3"
              /> 
            )}

            {filterType === "month" && (
              <input
                type="month"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                className="w-full text-black rounded-xl border p-3"
              />
            )}

          </div>

        </div>

        {loading ? (
          <div className="py-16 text-center text-lg">
            Đang tải...
          </div>
        ) : (
          <>
            <div className="mt-5 grid grid-cols-2 gap-4">

              <Card
                title="Thu nhập"
                value={stats.revenue}
                color="from-green-400 to-green-600"
              />

              <Card
                title="Chi tiêu"
                value={stats.expense}
                color="from-red-400 to-red-600"
              />

              <Card
                title="Lợi nhuận"
                value={stats.profit}
                color="from-orange-400 to-amber-500"
              />

              <CardText
                title="Đã bán"
                text={`${stats.quantity} phần`}
                color="from-cyan-400 to-blue-500"
              />

              <Card
                title="Cơm cháy"
                value={stats.tienComChay}
                color="from-yellow-400 to-orange-500"
              />

              <Card
                title="Món thêm"
                value={stats.tienMonThem}
                color="from-purple-500 to-violet-600"
              />

            </div>

            <div className="mt-6 rounded-3xl bg-white shadow">

              <div className="border-b p-5">

                <h2 className="text-xl font-bold">
                  Thống kê theo món
                </h2>

              </div>

              {(stats.products ?? []).map((item: any) => (
                <div
                  key={item.id}
                  className="flex justify-between border-b p-5"
                >
                  <div>

                    <p className="font-bold">
                      {item.name}
                    </p>

                    <p className="text-sm text-slate-500">
                      {Number(item.price).toLocaleString("vi-VN")}đ
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="font-bold text-blue-600">
                      {item.quantity} phần
                    </p>

                    <p className="text-green-600">
                      {Number(item.revenue).toLocaleString("vi-VN")}đ
                    </p>

                  </div>
                </div>
              ))}

            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}

function Card({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div className={`rounded-3xl bg-gradient-to-r ${color} p-5 text-white`}>
      <p>{title}</p>

      <h2 className="mt-3 text-3xl font-bold">
        {Number(value).toLocaleString("vi-VN")}đ
      </h2>
    </div>
  );
}

function CardText({
  title,
  text,
  color,
}: {
  title: string;
  text: string;
  color: string;
}) {
  return (
    <div className={`rounded-3xl bg-gradient-to-r ${color} p-5 text-white`}>
      <p>{title}</p>

      <h2 className="mt-3 text-3xl font-bold">
        {text}
      </h2>
    </div>
  );
}