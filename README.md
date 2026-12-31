<div align="center">

<img src="banner.svg" alt="Pantau Suhu Panel" width="100%" />

</div>

## Ringkasan

| Info | Nilai |
| --- | --- |
| Total upload | **2676** |
| Upload hari ini | 77 |
| Suhu terakhir | 50.4°C (cpu) |
| Batas suhu | 50°C |
| Status | Panas |
| Update terakhir | 2026-12-31 14:45:57 WIB |

## Cara kerja

- Suhu server dipantau terus oleh panel.
- Di atas 50°C: repo diperbarui lebih sering.
- Di bawah batas: tetap diperbarui terjadwal, hanya jam dan tanggalnya yang baru.
- Maksimal 100 upload otomatis per hari. Tiap upload, total di atas bertambah dan nomornya tercatat di pesan commit.

## Isi repo

| File | Fungsi |
| --- | --- |
| [`index.html`](index.html) | Tampilan web pemantau suhu |
| [`suhu.json`](suhu.json) | Data suhu terakhir dan riwayat |
| [`banner.svg`](banner.svg) | Banner status di atas |

<div align="center"><sub>Diperbarui otomatis oleh Panel Khai</sub></div>
