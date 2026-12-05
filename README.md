<div align="center">

<img src="banner.svg" alt="Pantau Suhu Panel" width="100%" />

</div>

## Ringkasan

| Info | Nilai |
| --- | --- |
| Total upload | **41** |
| Upload hari ini | 41 |
| Suhu terakhir | 40°C (cpu) |
| Batas suhu | 50°C |
| Status | Aman |
| Update terakhir | 2026-12-05 22:40:32 WIB |

## Cara kerja

- Suhu server Termux dipantau terus oleh panel.
- Di atas 50°C: repo diperbarui tanpa batas jumlah.
- Di bawah batas: tetap diperbarui terjadwal, minimal 100 kali per hari, hanya jam dan tanggalnya yang baru.
- Tiap upload, total di atas bertambah otomatis.

## Isi repo

| File | Fungsi |
| --- | --- |
| [`index.html`](index.html) | Tampilan web pemantau suhu |
| [`suhu.json`](suhu.json) | Data suhu terakhir dan riwayat |
| [`banner.svg`](banner.svg) | Banner status di atas |

<div align="center"><sub>Diperbarui otomatis oleh Panel Khai</sub></div>
