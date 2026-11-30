-- 0002_seed_plans.sql
-- Data awal contoh: minimal untuk demonstrasi Foreign Key
INSERT INTO plans (id, name, interval, price, discount, active) VALUES
('11111111-1111-1111-1111-111111111101', 'Paket Bulanan', 'Bulan', 150000.00, 0.00, TRUE),
('11111111-1111-1111-1111-111111111102', 'Paket Semester', 'Semester', 1500000.00, 0.00, TRUE);
