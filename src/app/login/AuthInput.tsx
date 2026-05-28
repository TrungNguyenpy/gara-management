"use client"

import { ReactNode } from "react"

interface AuthInputProps {
  id: string
  label: string
  type: string
  placeholder: string
  autoComplete?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  icon: ReactNode
  rightElement?: ReactNode
  required?: boolean
}

export default function AuthInput({
  id,
  label,
  type,
  placeholder,
  autoComplete,
  value,
  onChange,
  icon,
  rightElement,
  required = true,
}: AuthInputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold text-gray-700 ml-1">
        {label}
      </label>
      <div className="mt-1.5 relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="text-gray-400 group-focus-within:text-blue-500 transition-colors">
            {icon}
          </span>
        </div>
        <input
          id={id}
          type={type}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          className="block w-full pl-12 pr-12 py-4 border border-gray-200 rounded-2xl leading-5 bg-gray-50/50 placeholder-gray-400 text-gray-800 focus:text-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white sm:text-sm transition-all duration-200"
          onChange={onChange}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  )
}