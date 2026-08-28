export interface LegalSection {
  title: string;
  content: string;
}

export interface LegalDocument {
  type: "terms" | "privacy";
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: Record<"terms" | "privacy", LegalDocument> = {
  terms: {
    type: "terms",
    title: "Syarat & Ketentuan",
    description:
      "Harap baca syarat dan ketentuan ini dengan saksama sebelum melakukan transaksi di platform NIROIN.",
    lastUpdated: "2026",
    sections: [
      {
        title: "1. Ketentuan Umum",
        content:
          "NIROIN adalah platform digital yang menyediakan layanan top up berbagai judul game, pembelian voucher digital, serta langganan aplikasi premium. Dengan melakukan transaksi di platform ini, Anda dianggap telah memahami dan menyetujui seluruh ketentuan yang berlaku.",
      },
      {
        title: "2. Data Akun dan Pemesanan",
        content:
          "Pengguna wajib memasukkan data akun tujuan (seperti User ID game, Zone ID, nomor WhatsApp, atau alamat email) secara benar dan teliti. NIROIN tidak bertanggung jawab atas kegagalan atau kesalahan pengiriman yang diakibatkan oleh kekeliruan data dari pihak pengguna.",
      },
      {
        title: "3. Pembayaran dan Verifikasi",
        content:
          "Semua pembayaran diproses secara otomatis melalui metode pembayaran resmi yang tertera pada situs (seperti QRIS, E-Wallet, dan Transfer Bank). Pesanan akan segera diproses setelah pembayaran berhasil terverifikasi oleh sistem.",
      },
      {
        title: "4. Kebijakan Garansi dan Bantuan",
        content:
          "Apabila terjadi kendala pada pesanan atau item belum masuk dalam batas waktu yang wajar, pengguna berhak mengajukan permohonan pengecekan kepada tim support kami dengan menyertakan nomor pesanan atau bukti transaksi yang valid.",
      },
      {
        title: "5. Perubahan Ketentuan",
        content:
          "NIROIN berhak sewaktu-waktu memperbarui atau mengubah sebagian syarat dan ketentuan ini untuk menyesuaikan peningkatan layanan atau regulasi yang berlaku.",
      },
    ],
  },
  privacy: {
    type: "privacy",
    title: "Kebijakan Privasi",
    description:
      "Kami menghargai dan berkomitmen penuh untuk melindungi privasi dan keamanan data setiap pengguna NIROIN.",
    lastUpdated: "2026",
    sections: [
      {
        title: "1. Data yang Dikumpulkan",
        content:
          "Kami hanya mengumpulkan data yang diperlukan untuk memproses pesanan Anda, seperti User ID akun game, nomor WhatsApp, atau alamat email tujuan pengiriman produk.",
      },
      {
        title: "2. Penggunaan Informasi",
        content:
          "Informasi yang Anda berikan hanya digunakan untuk keperluan pemrosesan pesanan, konfirmasi status transaksi, pengiriman detail akun aplikasi premium, serta komunikasi layanan bantuan pelanggan.",
      },
      {
        title: "3. Keamanan Data",
        content:
          "Kami menerapkan langkah-langkah keamanan teknis standar untuk melindungi informasi transaksi Anda. Kami tidak pernah memperjualbelikan atau membagikan data pribadi Anda kepada pihak ketiga untuk tujuan pemasaran.",
      },
      {
        title: "4. Kanal Pembayaran Pihak Ketiga",
        content:
          "Setiap proses pembayaran ditangani oleh payment gateway pihak ketiga yang aman dan tersertifikasi. Data sensitif perbankan Anda tidak disimpan langsung di server kami.",
      },
      {
        title: "5. Hak Pengguna",
        content:
          "Pengguna berhak untuk meminta informasi, memperbarui data kontak pesanan, atau menghubungi customer support apabila memiliki pertanyaan terkait perlindungan data pribadi.",
      },
    ],
  },
};
