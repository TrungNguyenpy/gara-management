"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { useRouter } from "next/navigation"
import { Mail, Lock, Eye, EyeOff, Loader2, User } from "lucide-react"
import AuthLayout from "../login/AuthLayout"
import AuthInput from "../login/AuthInput"
import AuthAlert from "../login/AuthAlert"
import GoogleButton from "../login/GoogleButton"

export default function RegisterPage() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)
    setSuccessMsg(null)

    // Validate mật khẩu khớp nhau
    if (password !== confirmPassword) {
      setErrorMsg("Mật khẩu xác nhận không khớp.")
      return
    }

    // Validate độ dài mật khẩu tối thiểu
    if (password.length < 6) {
      setErrorMsg("Mật khẩu phải có ít nhất 6 ký tự.")
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })

    if (error) {
      setErrorMsg(error.message)
      setLoading(false)
    } else {
      setSuccessMsg(
        "Tạo tài khoản thành công! Vui lòng kiểm tra email để xác nhận tài khoản."
      )
      setLoading(false)
      // Chuyển hướng sang trang login sau 2 giây
      setTimeout(() => {
        router.push("/login")
      }, 2000)
    }
  }

  return (
    <AuthLayout
      title="Tạo tài khoản mới"
      subtitle="Đăng ký miễn phí để bắt đầu sử dụng hệ thống"
      footer={
        <>
          Bạn đã có tài khoản?{" "}
          <a
            href="/login"
            className="font-extrabold text-blue-600 hover:text-blue-500 transition-colors decoration-2 underline-offset-4"
          >
            Đăng nhập ngay
          </a>
        </>
      }
    >
      {errorMsg && <AuthAlert message={errorMsg} type="error" />}
      {successMsg && <AuthAlert message={successMsg} type="success" />}

      <form className="space-y-5" onSubmit={handleRegister}>
        <AuthInput
          id="full-name"
          label="Họ và tên"
          type="text"
          placeholder="Nguyễn Văn A"
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          icon={<User className="h-5 w-5" />}
        />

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
          placeholder="Tối thiểu 6 ký tự"
          autoComplete="new-password"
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

        <AuthInput
          id="confirm-password"
          label="Xác nhận mật khẩu"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Nhập lại mật khẩu"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          icon={<Lock className="h-5 w-5" />}
          rightElement={
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          }
        />

        {/* Điều khoản sử dụng */}
        <div className="flex items-start px-1 pt-1">
          <input
            id="terms"
            type="checkbox"
            required
            className="h-4 w-4 mt-0.5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-lg cursor-pointer"
          />
          <label
            htmlFor="terms"
            className="ml-2.5 block text-sm text-gray-600 cursor-pointer leading-relaxed"
          >
            Tôi đồng ý với{" "}
            <a href="#" className="font-bold text-blue-600 hover:text-blue-500 transition-colors">
              Điều khoản dịch vụ
            </a>{" "}
            và{" "}
            <a href="#" className="font-bold text-blue-600 hover:text-blue-500 transition-colors">
              Chính sách bảo mật
            </a>
          </label>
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
                Đang tạo tài khoản...
              </>
            ) : (
              "Tạo tài khoản"
            )}
          </button>
        </div>
      </form>

      <GoogleButton label="Đăng ký với Google" />
    </AuthLayout>
  )
}