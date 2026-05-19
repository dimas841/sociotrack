# SocioTrack — Social Media Analytics

Platform pemantauan analitik sosial media berbasis scraping data.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Recharts** — grafik interaktif
- **Lucide React** — ikon

## Cara Menjalankan

```bash
# 1. Masuk ke folder project
cd sociotrack

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Buka browser
# http://localhost:3000
```

Akan otomatis redirect ke `/profil/zulkifli-hasan`.

## Struktur Project

```
src/
├── app/
│   ├── globals.css            # Global styles + Tailwind
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Redirect ke profil ZH
│   └── profil/
│       └── zulkifli-hasan/
│           └── page.tsx       # Dashboard overview utama
├── components/
│   ├── Sidebar.tsx            # Navigasi sidebar kiri
│   ├── MetricCard.tsx         # Kartu metric (followers, engagement, dll)
│   ├── PlatformIcon.tsx       # Ikon platform sosmed
│   ├── EngagementChart.tsx    # Line chart tren engagement (Recharts)
│   ├── DistributionChart.tsx  # Donut chart distribusi platform (Recharts)
│   ├── PostCard.tsx           # Kartu postingan terpopuler
│   └── SentimentBar.tsx      # Bar sentimen publik
└── data/
    └── profiles.ts            # Data & tipe untuk semua profil
```

## Fitur

- ✅ Dashboard overview lengkap
- ✅ Filter per platform (Twitter, Instagram, Facebook, YouTube)
- ✅ Grafik tren engagement 7 hari
- ✅ Donut chart distribusi followers
- ✅ Postingan terpopuler lintas platform
- ✅ Analisis sentimen publik
- ✅ Keyword & topik trending
- ✅ Live tracking badge + tombol scrape ulang
- ✅ Sidebar navigasi dengan profil aktif

## Menambah Profil Baru

Edit `src/data/profiles.ts` dan tambahkan objek baru ke array `profiles`:

```typescript
{
  id: "nama-slug",
  name: "Nama Lengkap",
  slug: "nama-slug",
  title: "Jabatan",
  party: "Partai",
  region: "Daerah",
  // ...
}
```

Kemudian buat halaman baru di `src/app/profil/[slug]/page.tsx`.

## Integrasi Scraper

Data saat ini menggunakan mock data di `src/data/profiles.ts`.  
Untuk integrasi scraper sungguhan, ganti fungsi `getProfile()` dengan API call ke backend scraper Anda:

```typescript
// Contoh integrasi API
async function getProfile(slug: string) {
  const res = await fetch(`/api/profiles/${slug}`);
  return res.json();
}
```
