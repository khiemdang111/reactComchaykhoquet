import {
  HiOutlineBanknotes,
  HiOutlineWallet,
  HiOutlineChartBar,
  HiCalendarDays,
  HiCurrencyDollar,
  HiPlus,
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

export default function Spending() {
  const activeTab = "spending";
  const [title, setTitle] = useState("");

  const [amount, setAmount] = useState("");

  const [note, setNote] = useState("");

  const [totalExpense, setTotalExpense] = useState(0);

  const [expenses, setExpenses] = useState<any[]>([]);
  useEffect(() => {
    loadExpense();
  }, []);

  async function loadExpense() {
    try {
      const res = await api.get("/expenses/today");

      setTotalExpense(res.data.total);

      setExpenses(res.data.list);
    } catch (err) {
      console.log(err);
    }
  }
  async function saveExpense() {
    if (title === "") {
      alert("Nhập nội dung");

      return;
    }

    if (amount === "") {
      alert("Nhập số tiền");

      return;
    }

    try {
      await api.post("/expenses", {
        user_id: 1,

        title,

        amount: Number(amount),

        note,

        expense_date: new Date(),
      });

      setTitle("");

      setAmount("");

      setNote("");

      loadExpense();
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-50 pb-28">
      <div className="mx-auto max-w-md px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-slate-800">Chi tiêu</h1>

          <p className="mt-1 text-lg text-slate-500">
            Quản lý các khoản chi trong ngày
          </p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-slate-100">
            <div className="flex items-center gap-3">
              <div>
                <p className="text-sm text-slate-500">Hôm nay</p>

                <h2 className="text-xl font-bold text-slate-800">
                  {new Date().toLocaleDateString("vi-VN")}
                </h2>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-red-400 to-rose-400 p-5 text-white shadow-lg">
            <div className="flex items-center gap-3">
              <HiCurrencyDollar className="text-3xl" />

              <div>
                <p className="text-sm opacity-80">Tổng chi</p>

                <h2 className="text-2xl font-bold">
                  {totalExpense.toLocaleString("vi-VN")}đ
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
          <h2 className="mb-6 text-2xl font-bold text-slate-800">
            Thêm khoản chi
          </h2>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-600">
              Nội dung khoản chi
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ví dụ: Mua nguyên liệu..."
              className="h-14 w-full rounded-2xl border text-slate-950 border-slate-200 bg-slate-50 px-5"
            />
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-slate-600">
              Số tiền
            </label>

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="h-14 w-full rounded-2xl border text-slate-950 border-slate-200 bg-slate-50 px-5"
            />
            {/* <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold">
                  Ghi chú
                </label>

                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-2xl border p-4"
                />
              </div> */}
          </div>

          <button
            onClick={saveExpense}
            className="mt-8 flex h-14 w-full items-center justify-center rounded-2xl bg-gradient-to-r from-red-400 to-rose-400 text-white"
          > 
            <HiPlus />
            Thêm khoản chi
          </button>
        </div>

        {/* Recent Spending */}
        <div className="mt-6 rounded-3xl bg-white shadow-xl ring-1 ring-slate-100">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="text-xl font-bold text-slate-800">
              Khoản chi gần đây
            </h2>
          </div>

          <div className="divide-y">
            {expenses.map((item: any) => (
              <div
                key={item.id}
                className="flex items-center justify-between px-6 py-4"
              >
                <div>
                  <p className="font-semibold text-gray-500">{item.title}</p>

                  <p className="text-sm text-gray-500">{item.note}</p>
                </div>

                <div className="text-right">
                  <p className="font-bold text-red-500">
                    -{Number(item.amount).toLocaleString("vi-VN")}đ
                  </p>

                  <p className="text-xs text-gray-400">
                    {new Date(item.expense_date).toLocaleTimeString("vi-VN", {
                      hour: "2-digit",

                      minute: "2-digit",
                    })}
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
                    ? "scale-105 text-red-400"
                    : "text-slate-500 hover:text-red-500"
                }`}
              >
                <div
                  className={`rounded-2xl p-3 ${isActive ? "bg-red-100" : ""}`}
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
