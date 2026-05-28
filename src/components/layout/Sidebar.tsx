"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { 
  LayoutDashboard, 
  Car, 
  Package, 
  ClipboardList, 
  Wrench,
  ChevronRight,
  Receipt,
  Banknote,
  Settings2
} from "lucide-react"

const menu = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Quản lý xe", path: "/dashboard/xe", icon: Car },
  { name: "Vật tư", path: "/dashboard/vattu", icon: Package },
  { name: "Quy định", path: "/dashboard/adminrules", icon: Settings2 },
]

const phieuSubMenu = [
  { name: "Phiếu thu", path: "/dashboard/phieu/phieuthu", icon: Banknote },
  { name: "Phiếu sửa chữa", path: "/dashboard/phieu/phieusuachua", icon: Receipt },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [phieuOpen, setPhieuOpen] = useState(
    pathname.startsWith("/dashboard/phieu")
  )

  const isPhieuActive = pathname.startsWith("/dashboard/phieu")

  return (
    <div className="w-72 h-screen bg-white border-r border-slate-100 flex flex-col p-6 sticky top-0">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
          <Wrench className="text-white w-6 h-6" />
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-black text-slate-800 leading-none tracking-tight">GaraPro</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Management v1.0</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 px-2">Menu chính</p>
        <ul className="space-y-1.5">
          {menu.map((item) => {
            const isActive = pathname === item.path
            const Icon = item.icon
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={`group flex items-center justify-between p-3.5 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-xl shadow-blue-200"
                      : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                    <span className="font-bold text-sm">{item.name}</span>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 text-blue-200" />}
                </Link>
              </li>
            )
          })}

          {/* Phiếu với submenu */}
          <li>
            <button
              onClick={() => setPhieuOpen(!phieuOpen)}
              className={`group w-full flex items-center justify-between p-3.5 rounded-2xl transition-all duration-300 ${
                isPhieuActive && !phieuOpen
                  ? "bg-blue-600 text-white shadow-xl shadow-blue-200"
                  : isPhieuActive || phieuOpen
                  ? "text-blue-600 bg-slate-50"
                  : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"
              }`}
            >
              <div className="flex items-center gap-3">
                <ClipboardList className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                <span className="font-bold text-sm">Phiếu</span>
              </div>
              <ChevronRight
                className={`w-4 h-4 transition-transform duration-300 ${
                  phieuOpen ? "rotate-90" : ""
                } ${isPhieuActive ? "text-blue-400" : "text-slate-300"}`}
              />
            </button>

            {/* Submenu */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                phieuOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <ul className="mt-1.5 ml-4 space-y-1 border-l-2 border-slate-100 pl-3">
                {phieuSubMenu.map((sub) => {
                  const isSubActive = pathname === sub.path
                  const SubIcon = sub.icon
                  return (
                    <li key={sub.path}>
                      <Link
                        href={sub.path}
                        className={`flex items-center gap-3 p-2.5 rounded-xl transition-all duration-200 text-sm font-semibold ${
                          isSubActive
                            ? "bg-blue-50 text-blue-600"
                            : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"
                        }`}
                      >
                        <SubIcon className="w-4 h-4 flex-shrink-0" />
                        {sub.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          </li>
        </ul>
      </nav>

      {/* Bottom Card */}
      <div className="mt-auto bg-slate-50 rounded-3xl p-5 border border-slate-100">
        <p className="text-xs font-bold text-slate-800 mb-1">Cần hỗ trợ?</p>
        <p className="text-[10px] text-slate-500 mb-3 leading-relaxed">Gặp khó khăn khi sử dụng hệ thống? Liên hệ kỹ thuật ngay.</p>
        <button className="w-full py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-slate-100 transition-colors">
          Trung tâm hỗ trợ
        </button>
      </div>
    </div>
  )
}