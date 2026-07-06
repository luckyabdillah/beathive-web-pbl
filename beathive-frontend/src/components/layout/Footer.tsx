import Link from 'next/link';
import BrandLogo from '@/components/layout/BrandLogo';

const contactInfo = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'support@arsonus.com',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+62 812-3456-7890',
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || 'Jakarta, Indonesia',
};

type FooterProps = {
  className?: string;
};

export default function Footer({ className = '' }: FooterProps) {
  return (
    <footer className={`bg-surface border-t border-rim mt-16 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 mb-10">
          <div className="sm:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 w-fit">
              <BrandLogo frameClassName="h-7 w-7" textClassName="text-base" />
            </Link>
            <p className="text-sm text-[#6b6f82] leading-relaxed max-w-xs">
              Marketplace aset audio digital berisi sound effects dan musik berlisensi untuk kreator konten, game, film, podcast, dan presentasi.
            </p>
            <p className="mt-3 text-xs text-[#5a5d72] leading-relaxed max-w-xs">
              Semua transaksi diproses dalam mata uang Rupiah (IDR/Rp).
            </p>
          </div>

          <div>
            <p className="text-[10px] font-semibold text-[#5a5d72] uppercase tracking-widest mb-4">Explore</p>
            <ul className="space-y-2.5">
              {[
                { href: '/browse', label: 'Browse Sounds' },
                { href: '/browse?soundType=sfx', label: 'Sound Effects' },
                { href: '/browse?soundType=music', label: 'Music' },
                { href: '/pricing', label: 'Pricing' },
                { href: '/wishlist', label: 'Wishlist' },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-[#6b6f82] hover:text-accent-bright transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold text-[#5a5d72] uppercase tracking-widest mb-4">Creator</p>
            <ul className="space-y-2.5">
              {[
                { href: '/studio', label: 'Studio' },
                { href: '/dashboard', label: 'Dashboard' },
                { href: '/auth/register', label: 'Start Uploading' },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-[#6b6f82] hover:text-accent-bright transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold text-[#5a5d72] uppercase tracking-widest mb-4">Support</p>
            <ul className="space-y-2.5">
              {[
                { href: '/faq', label: 'FAQ' },
                { href: '#', label: 'Terms of Service' },
                { href: '#', label: 'Privacy Policy' },
                { href: `mailto:${contactInfo.email}`, label: 'Contact' },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-[#6b6f82] hover:text-accent-bright transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-[10px] font-semibold text-[#5a5d72] uppercase tracking-widest mb-4">Kontak</p>
            <ul className="space-y-3 text-sm text-[#6b6f82]">
              <li>
                <span className="block text-xs text-[#4a4d5e]">Telepon/WhatsApp</span>
                <a href={`tel:${contactInfo.phone.replace(/[^+\d]/g, '')}`} className="hover:text-accent-bright transition-colors">
                  {contactInfo.phone}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#4a4d5e]">Email</span>
                <a href={`mailto:${contactInfo.email}`} className="break-all hover:text-accent-bright transition-colors">
                  {contactInfo.email}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#4a4d5e]">Alamat</span>
                <span>{contactInfo.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mb-6 rounded-xl border border-rim bg-[#0d1017] px-4 py-4">
          <p className="text-[10px] font-semibold text-[#5a5d72] uppercase tracking-widest mb-2">Informasi Produk</p>
          <p className="text-sm text-[#6b6f82] leading-relaxed">
            Arsonus menyediakan lisensi dan unduhan aset audio digital, termasuk sound effects dan music, untuk penggunaan kreatif dan komersial sesuai ketentuan lisensi. Arsonus tidak menjual akses streaming film atau video.
          </p>
        </div>

        <div className="border-t border-rim pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#4a4d5e]">(c) {new Date().getFullYear()} Arsonus. All rights reserved.</p>
          <p className="text-xs text-[#4a4d5e]">Pembayaran dalam Rupiah.</p>
        </div>
      </div>
    </footer>
  );
}
