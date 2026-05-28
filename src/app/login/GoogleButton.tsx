"use client"

interface GoogleButtonProps {
  onClick?: () => void
  label?: string
}

export default function GoogleButton({ onClick, label = "Google Account" }: GoogleButtonProps) {
  return (
    <div className="mt-10">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-100"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">
            Hoặc tiếp tục với
          </span>
        </div>
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={onClick}
          className="w-full inline-flex justify-center items-center py-3.5 px-4 rounded-2xl border border-gray-200 bg-white text-sm font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 shadow-sm"
        >
          <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.273 0 3.191 2.69 1.145 6.655l4.121 3.11z" />
            <path fill="#34A853" d="M16.04 18.013c-1.09.593-2.325.896-3.64.896-2.903 0-5.414-1.89-6.282-4.515L2.001 17.5c2.146 4.14 6.445 6.5 10.399 6.5 2.637 0 5.111-.845 7.022-2.321l-3.382-3.666z" />
            <path fill="#4285F4" d="M23.49 12.275c0-.845-.067-1.472-.218-2.164H12.4v4.103h6.213c-.267 1.442-1.074 2.658-2.3 3.472l3.382 3.666C21.658 19.49 23.49 16.275 23.49 12.275z" />
            <path fill="#FBBC05" d="M5.624 14.394c-.198-.58-.312-1.299-.312-1.84s.114-1.26.312-1.84L1.503 7.604A11.45 11.45 0 0 0 1 12.554c0 1.765.39 3.441 1.077 4.946l3.547-3.106z" />
          </svg>
          {label}
        </button>
      </div>
    </div>
  )
}