import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";
import { company } from "./data";

export const metadata: Metadata = {
  title: `${company.name} | Survey dan Pemetaan`,
  description: "Perusahaan jasa survey, pemetaan, bathymetri, drone mapping, GIS, serta lidar dan scan 3D arsitektur di Pekanbaru.",
  verification: {
    google: "UIwnMVDRDYibT5ZBtOsIvOJ-n6SOokubGUUfcBC589Q",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-slate-50">
        
        {/* Top Banner */}
        <div className="bg-[#0b132b] text-white text-sm py-2 px-4 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4 z-50 relative shadow-md">
          <span className="font-bold text-blue-400">INFO TERBARU &rarr;</span>
          <span className="text-center">Layanan Pemetaan Lidar dan 3D Presisi Tinggi kini tersedia untuk proyek Anda.</span>
          <a href="/tis_virtual_office_v6.html" className="border border-white/40 hover:bg-white/20 px-4 py-1 rounded-full transition-colors text-xs font-semibold">
            Pelajari Lebih Lanjut
          </a>
        </div>

        {/* Navbar Melayang dengan Posisi Ditarik Ke Atas (mt-5) */}
        <header className="absolute w-full z-40 text-white mt-5 bg-gradient-to-b from-[#0b132b]/95 via-[#0b132b]/60 to-transparent pt-2 pb-6 border-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex justify-between items-center py-1">
              
              {/* Logo & Brand Tampil Penuh Tanpa Bulatan Putih */}
              <Link href="/" className="flex flex-col items-center hover:scale-105 transition-transform duration-300">
                <Image
                  src="/tis-logo.png"
                  alt={`Logo ${company.name}`}
                  width={75} 
                  height={75} 
                  className="drop-shadow-[0_10px_15px_rgba(0,0,0,0.6)] object-contain"
                  priority
                />
                <strong className="text-lg md:text-xl tracking-tight font-extrabold drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] text-center text-white mt-1">
                  {company.name}
                </strong>
              </Link>

              {/* Menu Tengah */}
              <nav className="hidden md:flex space-x-8 font-medium drop-shadow-md items-center">
                <Link href="/#about" className="hover:text-blue-300 transition-colors">Profil</Link>
                <a href="/tis_virtual_office_v6.html" className="hover:text-blue-300 transition-colors">Layanan</a>
                <Link href="/portfolio" className="hover:text-blue-300 transition-colors">Portofolio</Link>
                <Link href="/#projects" className="hover:text-blue-300 transition-colors">Pengalaman</Link>
                
                {/* Menu Tools Baru (Untuk Tampilan Desktop) */}
                <Link href="/peta-pancang.html" target="_blank" rel="noopener noreferrer" className="text-[#38bdf8] font-bold hover:text-blue-300 transition-colors">
                  Tools
                </Link>
              </nav>

              {/* Tombol Aksi Kanan */}
              <div className="hidden md:flex items-center gap-5 drop-shadow-md">
                <Link href="/#contact" className="font-semibold hover:text-blue-300 transition-colors">
                  Log in
                </Link>
                <Link href="/#contact" className="bg-white text-slate-900 px-6 py-2.5 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg">
                  Hubungi Kami
                </Link>
              </div>

            </div>
          </div>
        </header>

        <main>
          {children}
        </main>

        <footer className="bg-[#0b132b] text-white py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <strong className="text-2xl block mb-2 font-bold">{company.name}</strong>
              <p className="text-slate-400 max-w-sm text-sm leading-relaxed">{company.address}</p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <Link href="/" className="hover:text-blue-400">Beranda</Link>
              <a href="/tis_virtual_office_v6.html" className="hover:text-blue-400">Layanan</a>
              
              {/* Menu Tools Baru (Untuk Tampilan Mobile / HP) */}
              <Link href="/peta-pancang.html" target="_blank" rel="noopener noreferrer" className="text-[#38bdf8] hover:text-blue-400">
                Tools Peta
              </Link>

              <a href={company.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-blue-400">Google Maps</a>
              <a href={`mailto:${company.email}`} className="hover:text-blue-400">{company.email}</a>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
```[cite: 29, 36]

### Langkah Setelah *Paste* `layout.tsx`
1. *Commit* dan *push* `layout.tsx` ke *branch* `main` di GitHub, lalu tunggu *deploy* selesai[cite: 25].
2. Muat ulang halaman `titianintisurvei.com` (tekan `Ctrl+F5` atau *hard refresh* bila *cache* lama masih tersimpan), lalu klik menu **Layanan**[cite: 26, 36].
3. **Verifikasi:** Alamat halaman akan menuju `[https://www.titianintisurvei.com/tis_virtual_office_v6.html](https://www.titianintisurvei.com/tis_virtual_office_v6.html)` dan menampilkan **Kantor Virtual 3D**[cite: 29].

Apakah menu **Layanan** sudah mengarah ke `tis_virtual_office_v6.html` setelah *deploy* selesai?
