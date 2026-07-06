import {
  HiOutlineBanknotes,
  HiOutlineWallet,
  HiOutlineChartBar,
  HiPlus,
  HiOutlineCalendarDays,
} from "react-icons/hi2";
import anhComchay from "../images/anhcomchay.png";
import anhComchay45 from "../images/comchay.png";
import anhComchayRau from "../images/anhdiacomchay.jpg";
import anhComchayDacbiet from "../images/comchaydb.png";
import anhRauLuoc from "../images/anhrau.png";
import anhKhoQuet from "../images/anhkhoquet.png";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import api from "../api/api";

const extras = [
  {
    name: "Rau luộc",
    price: "10.000đ",
    image: anhRauLuoc,
  },
  {
    name: "Kho quẹt",
    price: "10.000đ",
    image: anhKhoQuet,
  },
];

const tabs = [
  {
    key: "income",
    label: "Thu nhập",
    icon: HiOutlineBanknotes,
  },
  {
    key: "expense",
    label: "Chi tiêu",
    icon: HiOutlineWallet,
  },
  {
    key: "stats",
    label: "Thống kê",
    icon: HiOutlineChartBar,
  },
];

export default function Income() {
  const activeTab = "income";
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [foods, setFoods] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const [todayStats, setTodayStats] = useState({
    revenue: 0,
    comChay: 0,
    monThem: 0,
    tienComChay: 0,
    tienMonThem: 0,
    orders: 0,

    quantity: 0,
  });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    const res = await api.get("/stats/today");
    console.log(res.data);
    setTodayStats(res.data);
  }

  useEffect(() => {
    loadFoods();
  }, []);

  async function loadFoods() {
    const res = await api.get("/products");

    setFoods(res.data);
  }
  async function saveSale() {
    if (!selectedItem) return;

    await api.post("/sales", {
      user_id: 1,

      product_id: selectedItem.id,

      quantity,

      unit_price: selectedItem.price,
    });

    await loadStats();

    setQuantity(1);

    setShowModal(false);
  }
  return (
    <div className="min-h-screen pb-32 bg-[#f4f4f5]">
      <div className="mx-auto max-w-md bg-white px-4 pt-6">
        {/* Header */}
        <div className="relative overflow-hidden rounded-[28px] bg-blue-300 p-6 shadow-lg shadow-amber-900/20">
          <div
            className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-14 -left-8 h-32 w-32 rounded-full bg-black/10"
            aria-hidden="true"
          />

          <div className="relative flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-white">
              <HiOutlineCalendarDays className="text-2xl" />
            </span>

            <div>
              <p className="text-sm font-medium tracking-wide text-amber-50/80 uppercase">
                Ngày bán
              </p>
              <p className="text-2xl font-extrabold text-white">
                {new Date().toLocaleDateString("vi-VN")}
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="rounded-[24px] border border-amber-900/5 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold tracking-wide text-zinc-400 uppercase">
              Đã bán
            </p>
            <p className="mt-2 text-3xl font-extrabold text-zinc-800">
              {todayStats.quantity}{" "}
              <span className="text-base font-semibold text-zinc-400">
                phần
              </span>
            </p>
          </div>

          <div className="rounded-[24px] border border-amber-900/5 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold tracking-wide text-zinc-400 uppercase">
              Tổng tiền
            </p>
            <p className="mt-2 text-3xl font-extrabold text-orange-600">
              {todayStats.revenue.toLocaleString()} đ
            </p>
          </div>

          <div className="rounded-[24px] border border-amber-900/5 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold tracking-wide text-zinc-400 uppercase">
              Cơm cháy
            </p>
            <p className="mt-2 text-base font-extrabold text-orange-600">
              <span className="text-blue-500">
                {todayStats.comChay.toLocaleString()} phần
              </span>{" "}
              <span className="text-zinc-950"> -</span>{" "}
              {todayStats.tienComChay.toLocaleString()} đ
            </p>
          </div>

          <div className="rounded-[24px] border border-amber-900/5 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold tracking-wide text-zinc-400 uppercase">
              Món thêm
            </p>
            <p className="mt-2 text-lg font-extrabold text-orange-600">
              <span className="text-blue-500">
                {todayStats.monThem.toLocaleString()} phần
              </span>{" "}
              <span className="text-zinc-950"> -</span>{" "}
              {todayStats.tienMonThem.toLocaleString()} đ
            </p>
          </div>
        </div>

        {/* Section */}
        <div className="mt-10 flex items-center gap-3">
          <span className="h-10 w-2 rounded-full bg-gradient-to-b from-orange-400 to-red-500" />
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900">
            Cơm cháy
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-5">
          {foods
            .filter((item) => Number(item.category_id) === 1)
            .map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedItem(item);
                  setShowModal(true);
                }}
                className="group cursor-pointer overflow-hidden border border-zinc-200 rounded-3xl bg-white shadow-lg shadow-zinc-200/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:scale-95"
              >
                <div className="overflow-hidden">
                  <img
                    src={`/images/${item.image}`}
                    alt={item.name}
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="space-y-3 p-4">
                  <h4 className="line-clamp-2 text-sm font-bold text-zinc-800">
                    {item.name}
                  </h4>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold text-red-500">
                      {Number(item.price).toLocaleString("vi-VN")}đ
                    </span>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Extra */}
        <div className="mt-9 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-8 w-1.5 rounded-full bg-orange-500" />
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-800">
              Món thêm
            </h2>
          </div>

          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-600">
            <HiPlus className="text-xl" />
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-5">
          {foods
            .filter((item) => Number(item.category_id) === 2)
            .map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedItem(item);
                  setShowModal(true);
                }}
                className="group cursor-pointer overflow-hidden border border-zinc-200 rounded-3xl bg-white shadow-lg shadow-zinc-200/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:scale-95"
              >
                <div className="overflow-hidden">
                  <img
                    src={`/images/${item.image}`}
                    alt={item.name}
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="space-y-3 p-4">
                  <h4 className="line-clamp-2 text-sm font-bold text-zinc-800">
                    {item.name}
                  </h4>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold text-red-500">
                      {Number(item.price).toLocaleString("vi-VN")}đ
                    </span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Bottom Tab */}
      <div className="fixed right-0 bottom-0 left-0 border-t border-zinc-200/70 bg-white/95 px-4 py-2 backdrop-blur-sm">
        <div className="mx-auto flex max-w-md items-center justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                className={`flex flex-col items-center gap-0.5 rounded-2xl px-5 py-2 transition-colors ${
                  isActive ? "bg-orange-50 text-orange-600" : "text-zinc-400"
                }`}
              >
                <Icon className="text-2xl" />
                <span className="text-xs font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center  px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-[28px] bg-white p-6 shadow-2xl">
            <h2 className="text-xl font-extrabold text-zinc-800">
              Xác nhận thêm
            </h2>

            <div className="mt-4 flex items-center gap-4 rounded-2xl bg-amber-50 p-3">
              <img
                src={`/images/${selectedItem?.image}`}
                alt={selectedItem?.name}
                className="h-16 w-16 shrink-0 rounded-xl object-cover shadow-sm"
              />

              <div>
                <p className="text-base font-bold text-zinc-800">
                  {selectedItem?.name}
                </p>
                <p className="mt-0.5 text-lg font-extrabold text-orange-600">
                  {selectedItem?.price}
                </p>
              </div>
            </div>

            <p className="mt-5 text-base text-zinc-500">
              Bạn có muốn thêm món này không?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 rounded-2xl border border-zinc-200 py-3 text-base font-semibold text-zinc-600 transition-colors active:bg-zinc-50"
              >
                Hủy
              </button>

              <button
                onClick={() => {
                  saveSale();
                  setShowModal(false);
                }}
                className="flex-1 rounded-2xl bg-orange-600 py-3 text-base font-semibold text-white shadow-sm shadow-orange-600/30 transition-colors active:bg-orange-700"
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}
