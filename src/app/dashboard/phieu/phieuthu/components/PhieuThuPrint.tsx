"use client"

import { forwardRef } from "react"
import { formatCurrency, safeNumber } from "@/lib/format"

export interface PhieuThuData {
  soPhieu: string
  ngayLap: string
  tenchuxe: string
  bienso: string
  dienthoai: string
  soTienThu: number
  tienNoCu: number
  tienNoConLai: number
  nguoiThu?: string
  ghiChu?: string
}

interface PhieuThuPrintProps {
  data: PhieuThuData
}

function formatDate(iso: string) {
  const d = new Date(iso)
  const valid = !isNaN(d.getTime()) ? d : new Date()
  return {
    full: `Ngày ${valid.getDate()} tháng ${valid.getMonth() + 1} năm ${valid.getFullYear()}`,
  }
}

const PhieuThuPrint = forwardRef<HTMLDivElement, PhieuThuPrintProps>(({ data }, ref) => {
  // Sanitize all monetary fields upfront — no downstream crash possible
  const soTienThu    = safeNumber(data.soTienThu)
  const tienNoCu     = safeNumber(data.tienNoCu)
  const tienNoConLai = safeNumber(data.tienNoConLai)

  const date = formatDate(data.ngayLap)

  return (
    <div
      ref={ref}
      className="phieu-thu-print"
      style={{
        fontFamily: "'Times New Roman', Times, serif",
        width: "210mm",
        minHeight: "148mm",
        margin: "0 auto",
        padding: "14mm 16mm 12mm",
        background: "#fff",
        color: "#111",
        fontSize: "12px",
        lineHeight: "1.6",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      {/* Watermark */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        pointerEvents: "none", zIndex: 0, overflow: "hidden",
      }}>
        <span style={{
          fontSize: "72px", fontWeight: 900,
          color: "rgba(16,185,129,0.04)",
          transform: "rotate(-30deg)", whiteSpace: "nowrap",
          userSelect: "none",
        }}>
          ĐÃ THANH TOÁN
        </span>
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
          <div>
            <div style={{ fontSize: "10px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Garage / Xưởng Sửa Chữa Xe
            </div>
            <div style={{ fontSize: "18px", fontWeight: 900, letterSpacing: "-0.02em", marginTop: "1px" }}>
              AUTO SERVICE
            </div>
            <div style={{ fontSize: "10px", color: "#9ca3af", marginTop: "2px" }}>
              123 Đường Láng, Đống Đa, Hà Nội &nbsp;|&nbsp; ☎ 024-3xxx-xxxx
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#9ca3af", marginBottom: "3px" }}>
              Số phiếu
            </div>
            <div style={{ fontSize: "16px", fontWeight: 900, fontFamily: "monospace", color: "#059669" }}>
              {data.soPhieu || "—"}
            </div>
          </div>
        </div>

        {/* Title bar */}
        <div style={{ borderTop: "2.5px solid #111", borderBottom: "1px solid #111", padding: "4px 0", marginBottom: "12px", textAlign: "center" }}>
          <div style={{ fontSize: "15px", fontWeight: 900, letterSpacing: "0.2em", textTransform: "uppercase" }}>
            PHIẾU THU TIỀN
          </div>
        </div>

        {/* Ngày lập */}
        <div style={{ textAlign: "right", fontSize: "11px", marginBottom: "12px", fontStyle: "italic", color: "#374151" }}>
          {date.full}
        </div>

        {/* Thông tin khách hàng */}
        <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "12px", fontSize: "12px" }}>
          <tbody>
            <Row label="Họ và tên chủ xe" value={data.tenchuxe || "—"} bold />
            <Row label="Biển số xe"       value={data.bienso    || "—"} mono />
            <Row label="Số điện thoại"    value={data.dienthoai || "—"} />
            {data.nguoiThu && <Row label="Người thu tiền" value={data.nguoiThu} />}
          </tbody>
        </table>

        {/* Bảng số tiền */}
        <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "12px", fontSize: "12px" }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              <th style={{ ...thStyle, textAlign: "left", width: "52%" }}>Nội dung</th>
              <th style={{ ...thStyle, textAlign: "right" }}>Số tiền</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tdStyle}>Tổng nợ trước khi thu</td>
              <td style={{ ...tdStyle, textAlign: "right", color: "#dc2626", fontWeight: 600 }}>
                {formatCurrency(tienNoCu)}
              </td>
            </tr>
            <tr style={{ background: "#f0fdf4" }}>
              <td style={{ ...tdStyle, fontWeight: 700 }}>Số tiền thu lần này</td>
              <td style={{ ...tdStyle, textAlign: "right", fontWeight: 900, fontSize: "14px", color: "#059669" }}>
                {formatCurrency(soTienThu)}
              </td>
            </tr>
            <tr>
              <td style={tdStyle}>Nợ còn lại sau khi thu</td>
              <td style={{
                ...tdStyle, textAlign: "right", fontWeight: 700,
                color: tienNoConLai === 0 ? "#059669" : "#d97706",
              }}>
                {tienNoConLai === 0 ? "Đã thanh toán hết ✓" : formatCurrency(tienNoConLai)}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Bằng chữ */}
        <div style={{ border: "1px solid #d1d5db", borderRadius: "3px", padding: "6px 10px", marginBottom: "14px", fontSize: "11px" }}>
          <span style={{ color: "#6b7280" }}>Bằng chữ: </span>
          <span style={{ fontStyle: "italic", fontWeight: 600 }}>
            {numberToWords(soTienThu)} đồng chẵn.
          </span>
        </div>

        {/* Ghi chú */}
        {data.ghiChu && (
          <div style={{ marginBottom: "14px", fontSize: "11px" }}>
            <span style={{ color: "#6b7280" }}>Ghi chú: </span>
            <span>{data.ghiChu}</span>
          </div>
        )}

        {/* Ký tên */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", textAlign: "center" }}>
          {["NGƯỜI NỘP TIỀN", "NGƯỜI THU TIỀN"].map((name) => (
            <div key={name} style={{ width: "40%" }}>
              <div style={{ fontSize: "11px", fontWeight: 700, marginBottom: "40px" }}>{name}</div>
              <div style={{ borderTop: "1px solid #d1d5db", paddingTop: "4px", fontSize: "10px", color: "#9ca3af" }}>
                (Ký, ghi rõ họ tên)
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          marginTop: "16px", paddingTop: "6px",
          borderTop: "1px dashed #d1d5db",
          display: "flex", justifyContent: "space-between",
          fontSize: "9px", color: "#9ca3af",
        }}>
          <span>In lúc: {new Date().toLocaleString("vi-VN")}</span>
          <span>Phiếu này có giá trị như biên lai thu tiền.</span>
        </div>

      </div>
    </div>
  )
})

PhieuThuPrint.displayName = "PhieuThuPrint"
export default PhieuThuPrint

// ─── helpers ─────────────────────────────────────────────────────────────────

const thStyle: React.CSSProperties = {
  border: "1px solid #d1d5db",
  padding: "6px 10px",
  fontWeight: 700,
  fontSize: "11px",
}

const tdStyle: React.CSSProperties = {
  border: "1px solid #e5e7eb",
  padding: "6px 10px",
}

function Row({ label, value, bold, mono }: { label: string; value: string; bold?: boolean; mono?: boolean }) {
  return (
    <tr>
      <td style={{ ...tdStyle, color: "#6b7280", width: "36%", background: "#fafafa", fontSize: "11px" }}>{label}</td>
      <td style={{
        ...tdStyle,
        fontWeight: bold ? 700 : 400,
        fontFamily: mono ? "monospace" : "inherit",
        fontSize: mono ? "13px" : "12px",
        letterSpacing: mono ? "0.06em" : "normal",
      }}>
        {value}
      </td>
    </tr>
  )
}

function numberToWords(n: number): string {
  const safe = safeNumber(n)
  if (safe === 0) return "không"
  const units = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"]
  const teens = ["mười", "mười một", "mười hai", "mười ba", "mười bốn", "mười lăm",
    "mười sáu", "mười bảy", "mười tám", "mười chín"]

  function readHundreds(num: number): string {
    if (num === 0) return ""
    const h = Math.floor(num / 100)
    const t = Math.floor((num % 100) / 10)
    const u = num % 10
    let result = h > 0 ? units[h] + " trăm" : ""
    if (t === 0 && u === 0) return result.trim()
    if (t === 0) return (result + (h > 0 ? " lẻ " : "") + units[u]).trim()
    if (t === 1) return (result + " " + teens[u]).trim()
    return (result + " " + units[t] + " mươi" + (u > 0 ? " " + (u === 5 ? "lăm" : units[u]) : "")).trim()
  }

  const chunks: number[] = []
  let temp = safe
  while (temp > 0) { chunks.unshift(temp % 1000); temp = Math.floor(temp / 1000) }

  const labels = ["", " nghìn", " triệu", " tỷ"]
  const parts: string[] = []
  chunks.forEach((c, i) => {
    if (c === 0) return
    const label = labels[chunks.length - 1 - i] || ""
    parts.push(readHundreds(c) + label)
  })

  return parts.join(" ").replace(/\s+/g, " ").trim()
}