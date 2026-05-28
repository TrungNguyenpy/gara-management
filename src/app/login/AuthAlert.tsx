"use client"

import { AlertCircle, CheckCircle } from "lucide-react"

interface AuthAlertProps {
  message: string
  type?: "error" | "success"
}

export default function AuthAlert({ message, type = "error" }: AuthAlertProps) {
  const isError = type === "error"

  return (
    <div
      className={`mb-6 p-4 rounded-xl border flex items-center gap-3 animate-in fade-in zoom-in duration-300 ${
        isError
          ? "bg-red-50 border-red-100 text-red-700"
          : "bg-green-50 border-green-100 text-green-700"
      }`}
    >
      {isError ? (
        <AlertCircle className="w-5 h-5 flex-shrink-0" />
      ) : (
        <CheckCircle className="w-5 h-5 flex-shrink-0" />
      )}
      <p className="text-sm font-semibold">{message}</p>
    </div>
  )
}