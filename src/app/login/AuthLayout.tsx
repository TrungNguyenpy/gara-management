"use client"

import { Lock } from "lucide-react"

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: React.ReactNode
  footer?: React.ReactNode
}

export default function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Brand icon */}
        <div className="flex justify-center">
          <div className="bg-blue-600 p-3.5 rounded-2xl shadow-xl transform transition-transform hover:rotate-12">
            <Lock className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
          {title}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-500 font-medium">
          {subtitle}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-10 px-4 shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] border border-gray-100 sm:rounded-[2rem] sm:px-10 transition-all duration-500">
          {children}
        </div>
      </div>

      {footer && (
        <div className="mt-10 text-center text-sm text-gray-500 font-medium">
          {footer}
        </div>
      )}
    </div>
  )
}