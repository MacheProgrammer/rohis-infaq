export interface infaq_masjid {
  id: string;
  created_at: string;
  tanggal_display: string;
  nominal_rohis: number;
  nominal_sekolah: number;
}

export interface TableInfaqMasjid extends infaq_masjid {
  no: number;
  jumlah: number;
}
