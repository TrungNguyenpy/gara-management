"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { useRouter } from "next/navigation"
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react"
import AuthLayout from "./AuthLayout"
import AuthInput from "./AuthInput"
import AuthAlert from "./AuthAlert"
import GoogleButton from "./GoogleButton"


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
    <AuthLayout
      title="Chào mừng trở lại"
      subtitle="Vui lòng nhập thông tin để truy cập hệ thống"
      footer={
        <>
          Bạn chưa có tài khoản?{" "}
          <a
            href="/register"
            className="font-extrabold text-blue-600 hover:text-blue-500 transition-colors decoration-2 underline-offset-4"
          >
            Tạo tài khoản miễn phí
          </a>
        </>
      }
    >
      {errorMsg && <AuthAlert message={errorMsg} type="error" />}

      <form className="space-y-6" onSubmit={handleLogin}>
        <AuthInput
          id="email"
          label="Địa chỉ Email"
          type="email"
          placeholder="name@company.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={<Mail className="h-5 w-5" />}
        />

        <AuthInput
          id="password"
          label="Mật khẩu"
          type={showPassword ? "text" : "password"}
          placeholder="••••••••"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={<Lock className="h-5 w-5" />}
          rightElement={
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          }
        />

        <div className="flex items-center justify-between px-1">
          <div className="flex items-center">
            <input
              id="remember-me"
              type="checkbox"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-lg cursor-pointer"
            />
            <label
              htmlFor="remember-me"
              className="ml-2.5 block text-sm text-gray-600 cursor-pointer hover:text-gray-900 transition-colors"
            >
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
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 hover:shadow-blue-500/30 active:scale-[0.98] focus:ring-4 focus:ring-blue-500/30"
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

      <GoogleButton />
    </AuthLayout>
  )
}