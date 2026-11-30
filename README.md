# Kelasify

**Bimbel management platform.**

Kelasify satu platform untuk bimbel berbayar. Siswa beli paket bulanan / tahunan, paket aktif, tutor ajukan jadwal, sesi online / offline di-booking, meeting link auto dibuat, dan payment diproses — semuanya dalam satu tempat.

## Fitur Utama

- **Auth** — register / login / logout / me. Role: siswa, tutor, admin. JWT access + refresh token, bcrypt hash, rate limit login.
- **Plan** — paket berbayar: bulanan, tahunan, promo. Price & discount.
- **Subscription** — pembelian paket, aktivasi otomatis, perpanjangan, pembatalan.
- **Tutor & Student** — manajemen tutor dan siswa.
- **Session** — booking tutor, mode online / offline, status (booked / completed / cancelled).
- **Meeting** — auto create meeting link (Google Meet / Zoom).
- **Payment** — pembayaran via gateway (Midtrans / Xendit), callback & status update, idempotency.

## Tech Stack

- Backend: Next.js (layered modular monolith)
- Frontend: React + Tailwind (atomic programming)
- DB: PostgreSQL

## Arsitektur

Backend memakai layered modular monolith:

handler -> controller -> service -> repository -> model

DTO tiap layer. Tanpa business logic di controller.

Frontend memakai atomic programming: komponen kecil, satu concern, compose.

## Getting Started

### Prasyarat

- Node.js
- Docker (PostgreSQL)

### Menjalankan

```bash
docker compose up -d
npm --prefix backend run dev
npm --prefix frontend run dev
```

## Dokumentasi

- PRD.md
- ARCHITECTURE.md
- DATABASE.md
- API.md
- UI.md
- TASKS.md
- AGENTS.md
