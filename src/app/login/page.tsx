"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { useRouter } from "next/navigation"
import { Mail, Lock, Eye, EyeOff, Loader2, AlertCircle } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setErrorMsg(error.message)
      setLoading(false)
    } else {
      router.push("/dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Biểu tượng thương hiệu */}
        <div className="flex justify-center">
          <div className="bg-blue-600 p-3.5 rounded-2xl shadow-xl transform transition-transform hover:rotate-12">
            <Lock className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
          Chào mừng trở lại
        </h2>
        <p className="mt-2 text-center text-sm text-gray-500 font-medium">
          Vui lòng nhập thông tin để truy cập hệ thống
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        {/* Card đăng nhập với đổ bóng sâu và viền mịn */}
        <div className="bg-white py-10 px-4 shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] border border-gray-100 sm:rounded-[2rem] sm:px-10 transition-all duration-500">
          
          {/* Thông báo lỗi chuyên nghiệp */}
          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-700 animate-in fade-in zoom-in duration-300">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-semibold">{errorMsg}</p>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 ml-1">
                Địa chỉ Email
              </label>
              <div className="mt-1.5 relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-blue-600">
                  <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500" />
                </div>
                <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="name@company.com"
                    className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl leading-5 bg-gray-50/50 placeholder-gray-400 text-gray-800 focus:text-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white sm:text-sm transition-all duration-200"
                    onChange={(e) => setEmail(e.target.value)}
                  />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 ml-1">
                Mật khẩu
              </label>
              <div className="mt-1.5 relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-blue-600">
                  <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="block w-full pl-12 pr-12 py-4 border border-gray-200 rounded-2xl leading-5 bg-gray-50/50 placeholder-gray-400 text-gray-800 focus:text-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white sm:text-sm transition-all duration-200"
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-lg cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2.5 block text-sm text-gray-600 cursor-pointer hover:text-gray-900 transition-colors">
                  Ghi nhớ tôi
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-bold text-blue-600 hover:text-blue-500 transition-colors">
                  Quên mật khẩu?
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className={`w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-2xl shadow-xl text-base font-bold text-white transition-all duration-300
                  ${loading 
                    ? 'bg-blue-400 cursor-not-allowed' 
                    : 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-500/30 active:scale-[0.98] focus:ring-4 focus:ring-blue-500/30'
                  }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Đang xác thực...
                  </>
                ) : (
                  "Đăng nhập ngay"
                )}
              </button>
            </div>
          </form>

          {/* Ngăn cách hoặc đăng nhập khác */}
          <div className="mt-10">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">Hoặc tiếp tục với</span>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                className="w-full inline-flex justify-center items-center py-3.5 px-4 rounded-2xl border border-gray-200 bg-white text-sm font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 shadow-sm"
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.273 0 3.191 2.69 1.145 6.655l4.121 3.11z" />
                  <path fill="#34A853" d="M16.04 18.013c-1.09.593-2.325.896-3.64.896-2.903 0-5.414-1.89-6.282-4.515L2.001 17.5c2.146 4.14 6.445 6.5 10.399 6.5 2.637 0 5.111-.845 7.022-2.321l-3.382-3.666z" />
                  <path fill="#4285F4" d="M23.49 12.275c0-.845-.067-1.472-.218-2.164H12.4v4.103h6.213c-.267 1.442-1.074 2.658-2.3 3.472l3.382 3.666C21.658 19.49 23.49 16.275 23.49 12.275z" />
                  <path fill="#FBBC05" d="M5.624 14.394c-.198-.58-.312-1.299-.312-1.84s.114-1.26.312-1.84L1.503 7.604A11.45 11.45 0 0 0 1 12.554c0 1.765.39 3.441 1.077 4.946l3.547-3.106z" />
                </svg>
                Google Account
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <p className="mt-10 text-center text-sm text-gray-500 font-medium">
        Bạn chưa có tài khoản?{' '}
        <a href="#" className="font-extrabold text-blue-600 hover:text-blue-500 transition-colors decoration-2 underline-offset-4">
          Tạo tài khoản miễn phí
        </a>
      </p>
    </div>
  )
}