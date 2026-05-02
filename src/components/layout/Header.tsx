"use client"

import { supabase } from "../../lib/supabaseClient"
import { useRouter } from "next/navigation"
import { 
  LogOut, 
  Bell, 
  Search, 
  User, 
  Settings,
  ChevronDown 
} from "lucide-react"
import { useState } from "react"

export default function Header() {
  const router = useRouter()
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/login")
  }

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-3 shadow-sm">
      {/* Cụm bên trái: Tiêu đề & Search */}
      <div className="flex items-center gap-8">
        <h2 className="text-xl font-black text-slate-800 tracking-tight">
          Dashboard
        </h2>
        
        <div className="hidden md:flex items-center relative group">
          <Search className="w-4 h-4 absolute left-3 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Tìm biển số xe, khách hàng..." 
            className="pl-10 pr-4 py-2 bg-slate-50 border border-transparent rounded-xl text-sm w-64 focus:outline-none focus:bg-white focus:border-blue-200 focus:ring-4 focus:ring-blue-500/5 transition-all"
          />
        </div>
      </div>

      {/* Cụm bên phải: Actions & Profile */}
      <div className="flex items-center gap-4">
        {/* Nút thông báo */}
        <button className="p-2.5 text-slate-500 hover:bg-slate-50 rounded-xl relative transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
        </button>

        {/* Ngăn cách */}
        <div className="h-8 w-[1px] bg-slate-100 mx-2"></div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 p-1 pr-3 hover:bg-slate-50 rounded-2xl transition-all border border-transparent hover:border-slate-100"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-200">
              AD
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-black text-slate-800 leading-none">Admin Gara</p>
              <p className="text-[10px] text-slate-500 font-bold mt-1">Quản trị viên</p>
            </div>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Menu thả xuống */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-100 rounded-2xl shadow-2xl shadow-slate-200/50 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-2 border-b border-slate-50 mb-2">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Tài khoản</p>
              </div>
              
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors font-medium">
                <User className="w-4 h-4" /> Hồ sơ cá nhân
              </button>
              
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors font-medium">
                <Settings className="w-4 h-4" /> Cài đặt hệ thống
              </button>

              <div className="h-[1px] bg-slate-50 my-2"></div>

              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors font-bold"
              >
                <LogOut className="w-4 h-4" /> Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}