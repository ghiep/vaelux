import React, { useState } from 'react';
import {
  ShieldCheck,
  Store,
  ArrowRight,
  Lock,
  Mail,
  UserPlus,
  KeyRound,
  AlertCircle,
} from 'lucide-react';
import { VaeluxLogoIcon } from '../components/Navbar';

export default function LoginPage({
  onLoginAdmin,
  onLoginReseller,
  onRegisterReseller,
  navigate,
}) {
  const [role, setRole] = useState('admin'); // 'admin' | 'reseller'
  const [mode, setMode] = useState('login'); // 'login' | 'register' (reseller only)
  const [email, setEmail] = useState('admin@vaelux.com');
  const [password, setPassword] = useState('vaelux2026');
  const [error, setError] = useState('');

  // Reseller signup fields
  const [regName, setRegName] = useState('');
  const [regOwner, setRegOwner] = useState('');
  const [regCity, setRegCity] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const switchRole = (nextRole) => {
    setRole(nextRole);
    setMode('login');
    setError('');
    if (nextRole === 'admin') {
      setEmail('admin@vaelux.com');
      setPassword('vaelux2026');
    } else {
      setEmail('reseller@vaelux.com');
      setPassword('reseller2026');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (role === 'admin') {
      const ok = onLoginAdmin(email.trim(), password);
      if (!ok) {
        setError('Email atau password Admin tidak valid.');
      }
      return;
    }

    if (mode === 'login') {
      const ok = onLoginReseller(email.trim(), password);
      if (!ok) {
        setError('Akun Reseller tidak ditemukan atau password salah.');
      }
    } else {
      if (!regName.trim() || !regOwner.trim() || !regEmail.trim() || !regPassword.trim()) {
        setError('Mohon lengkapi semua kolom pendaftaran reseller.');
        return;
      }
      const res = onRegisterReseller({
        name: regName.trim(),
        owner: regOwner.trim(),
        city: regCity.trim() || 'Jakarta, Indonesia',
        email: regEmail.trim(),
        password: regPassword,
      });
      if (!res.ok) {
        setError(res.message);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0807] pt-28 pb-24 flex items-center justify-center px-6">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-[#F4DFBB]/14 bg-[#0E0A09] shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
        {/* Left Visual Editorial Column */}
        <div className="relative lg:col-span-5 hidden lg:flex flex-col justify-between p-10 bg-[#0A0807] overflow-hidden">
          <img
            src="/images/vaelux-portrait.webp"
            alt="VAELUX Portal"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/55 to-[#0A0807]/70" />

          <div className="relative z-10 flex items-center gap-2.5 text-[#F4DFBB]">
            <VaeluxLogoIcon className="w-5 h-6" />
            <span className="font-serif text-2xl">Vaelux</span>
          </div>

          <div className="relative z-10">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#F4843A] mb-2">
              {role === 'admin' ? 'Maison Administration' : 'Official Partner Network'}
            </p>
            <h2 className="font-serif text-4xl leading-[1.05] text-[#F4DFBB]">
              {role === 'admin' ? (
                <>
                  Curate the <span className="serif-italic">collection.</span>
                </>
              ) : (
                <>
                  Grow with <span className="serif-italic">Vaelux.</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-xs text-[#98897B] leading-relaxed">
              {role === 'admin'
                ? 'Kelola katalog parfum, ubah gambar produk & banner secara langsung, serta pantau pesanan pelanggan dan mitra reseller.'
                : 'Akses harga grosir khusus mitra resmi, pesan stok langsung dari atelier, dan kelola kode referral Anda.'}
            </p>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 p-7 sm:p-10">
          {/* Role Switcher */}
          <div className="grid grid-cols-2 gap-2 rounded-full border border-[#F4DFBB]/14 bg-[#0A0807] p-1.5 mb-8">
            <button
              type="button"
              onClick={() => switchRole('admin')}
              className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-xs transition-all cursor-pointer ${
                role === 'admin'
                  ? 'bg-[#F4DFBB] text-[#0A0807] font-medium'
                  : 'text-[#98897B] hover:text-[#F4DFBB]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </button>
            <button
              type="button"
              onClick={() => switchRole('reseller')}
              className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-xs transition-all cursor-pointer ${
                role === 'reseller'
                  ? 'bg-[#F4DFBB] text-[#0A0807] font-medium'
                  : 'text-[#98897B] hover:text-[#F4DFBB]'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>Reseller Portal</span>
            </button>
          </div>

          <div className="mb-6">
            <h1 className="font-serif text-4xl text-[#F4DFBB]">
              {role === 'admin'
                ? 'Admin Sign In'
                : mode === 'login'
                ? 'Reseller Sign In'
                : 'Daftar Reseller'}
            </h1>
            <p className="mt-1.5 text-xs text-[#98897B]">
              {role === 'admin'
                ? 'Masuk ke dashboard manajemen produk & media VAELUX.'
                : mode === 'login'
                ? 'Masuk ke dashboard grosir & mitra resmi VAELUX.'
                : 'Bergabung sebagai mitra resmi VAELUX dan dapatkan diskon grosir mulai 15%.'}
            </p>
          </div>

          {error && (
            <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {role === 'reseller' && mode === 'register' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Nama Toko / Butik
                  </label>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Atelier Nusantara"
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Nama Pemilik
                  </label>
                  <input
                    type="text"
                    required
                    value={regOwner}
                    onChange={(e) => setRegOwner(e.target.value)}
                    placeholder="Budi Santoso"
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                  Kota
                </label>
                <input
                  type="text"
                  value={regCity}
                  onChange={(e) => setRegCity(e.target.value)}
                  placeholder="Bandung, Indonesia"
                  className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="partner@toko.id"
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-fire w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm cursor-pointer mt-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>Daftar & Masuk Dashboard</span>
              </button>

              <p className="text-center text-xs text-[#98897B] pt-2">
                Sudah punya akun reseller?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className="text-[#F4843A] hover:underline cursor-pointer"
                >
                  Masuk di sini
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#98897B]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] pl-11 pr-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#98897B]" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] pl-11 pr-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-fire w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm cursor-pointer mt-2"
              >
                <span>
                  {role === 'admin' ? 'Masuk Dashboard Admin' : 'Masuk Dashboard Reseller'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {role === 'reseller' && (
                <p className="text-center text-xs text-[#98897B] pt-1">
                  Belum terdaftar sebagai mitra?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      setError('');
                    }}
                    className="text-[#F4843A] hover:underline cursor-pointer"
                  >
                    Daftar Reseller Baru
                  </button>
                </p>
              )}

              {/* Quick Demo Credentials Box */}
              <div className="mt-6 rounded-xl border border-[#F4DFBB]/12 bg-[#140E0C] p-4 text-xs">
                <div className="flex items-center gap-2 text-[#F4843A] mb-2">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span className="uppercase tracking-[0.18em] text-[10px]">
                    Akun Demo Siap Pakai
                  </span>
                </div>
                {role === 'admin' ? (
                  <div className="flex items-center justify-between text-[#98897B]">
                    <span>
                      Email: <strong className="text-[#F4DFBB]">admin@vaelux.com</strong> · Pass:{' '}
                      <strong className="text-[#F4DFBB]">vaelux2026</strong>
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-[#98897B]">
                    <span>
                      Email: <strong className="text-[#F4DFBB]">reseller@vaelux.com</strong> · Pass:{' '}
                      <strong className="text-[#F4DFBB]">reseller2026</strong>
                    </span>
                  </div>
                )}
              </div>
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-[#F4DFBB]/10 text-center">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="text-xs text-[#98897B] hover:text-[#F4DFBB] transition-colors cursor-pointer"
            >
              ← Kembali ke Storefront VAELUX
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
