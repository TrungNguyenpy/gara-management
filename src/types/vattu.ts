export interface VatTu {
  mavattu?: number
  tenvattu: string
  dongia: number
  soluongton: number
}

export interface VatTuResponse {
  data: VatTu[]
  count: number
}