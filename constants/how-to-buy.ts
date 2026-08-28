import type { HowToBuyTab } from "@/types/how-to-buy";

export const HOW_TO_BUY_TABS: HowToBuyTab[] = [
  {
    id: "game",
    label: "Top Up Game",
    shortLabel: "Game",
    iconName: "gamepad",
    badge: "Instan & Otomatis",
    steps: [
      {
        stepNumber: 1,
        title: "Pilih Game & Nominal",
        description:
          "Tentukan game favorit Anda lalu pilih nominal item, diamond, koin, atau voucher yang diinginkan.",
        iconName: "gamepad",
        badgeText: "Langkah 01",
      },
      {
        stepNumber: 2,
        title: "Masukkan Data Akun",
        description:
          "Isi User ID, Zone ID, atau Tag akun game Anda dengan benar agar pengiriman tepat sasaran.",
        iconName: "user-check",
        badgeText: "Langkah 02",
      },
      {
        stepNumber: 3,
        title: "Pilih Metode Pembayaran",
        description:
          "Pilih metode pembayaran yang tersedia seperti QRIS, E-Wallet, atau Transfer Bank lalu selesaikan tagihan.",
        iconName: "credit-card",
        badgeText: "Langkah 03",
      },
      {
        stepNumber: 4,
        title: "Item Masuk Otomatis",
        description:
          "Sistem memproses pesanan secara instan dan item akan langsung masuk ke dalam akun game Anda.",
        iconName: "zap",
        badgeText: "Selesai",
      },
    ],
  },
  {
    id: "app",
    label: "Aplikasi Premium",
    shortLabel: "Aplikasi",
    iconName: "app-window",
    badge: "100% Bergaransi",
    steps: [
      {
        stepNumber: 1,
        title: "Pilih Aplikasi & Paket",
        description:
          "Pilih aplikasi digital yang dibutuhkan serta tentukan durasi paket langganan yang Anda inginkan.",
        iconName: "app-window",
        badgeText: "Langkah 01",
      },
      {
        stepNumber: 2,
        title: "Masukkan Kontak Pengiriman",
        description:
          "Cantumkan nomor WhatsApp atau alamat email aktif untuk menerima detail akun atau tautan aktivasi.",
        iconName: "mail",
        badgeText: "Langkah 02",
      },
      {
        stepNumber: 3,
        title: "Lakukan Pembayaran",
        description:
          "Selesaikan pembayaran dengan mudah menggunakan QRIS atau metode pembayaran instan lainnya.",
        iconName: "wallet",
        badgeText: "Langkah 03",
      },
      {
        stepNumber: 4,
        title: "Aktivasi & Siap Digunakan",
        description:
          "Detail akun atau instruksi aktivasi dikirimkan secara instan dan langsung siap dipakai dengan garansi resmi.",
        iconName: "shield-check",
        badgeText: "Selesai",
      },
    ],
  },
];
