'use client';

import Link from 'next/link';
import Image from 'next/image';
import { waLink, INSTAGRAM_URL, TIKTOK_URL } from '@/lib/utils';
import styles from './Footer.module.css';

const footerLinks = {
  layanan: [
    { href: '/services/tugas-kuliah', label: 'Tugas Kuliah' },
    { href: '/services/website-aplikasi', label: 'Website & Aplikasi' },
    { href: '/services/skripsi', label: 'Skripsi' },
    { href: '/services/video-editor', label: 'Video Editor' },
    { href: '/services/ai-foto', label: 'AI Foto' },
    { href: '/services/ai-video', label: 'AI Video' },
  ],
  menu: [
    { href: '/', label: 'Beranda' },
    { href: '/services', label: 'Semua Layanan' },
    { href: '/katalog', label: 'Katalog' },
    { href: '/order', label: 'Buat Pesanan' },
    { href: '/contact', label: 'Kontak' },
  ],
};

const socialIcons = {
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.12-3.44-3.17-3.8-5.46-.4-2.51.33-5.06 2.01-6.93 1.51-1.67 3.73-2.67 5.96-2.73.04 1.42-.04 2.85.03 4.27-1.33.16-2.62.83-3.43 1.89-.9 1.15-1.18 2.75-.72 4.14.44 1.25 1.54 2.22 2.84 2.5 1.15.26 2.39.06 3.4-.56.9-.53 1.56-1.4 1.83-2.4.15-.55.2-1.12.2-1.69V.02z" />
    </svg>
  ),
};

const socialUrls = {
  whatsapp: waLink(),
  instagram: INSTAGRAM_URL,
  tiktok: TIKTOK_URL,
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Glow line */}
      <div className={styles.topLine} />

      <div className={`container ${styles.content}`}>
        {/* Brand Column */}
        <div className={styles.brandCol}>
          <Link href="/" className={styles.logo} aria-label="VONETIS Beranda">
            <div className={styles.logoMarkWrap}>
              <Image
                src="/branding/vonetis_triple_crown_icon.svg"
                alt="VONETIS Emblem"
                width={30}
                height={30}
                className={styles.logoEmblem}
              />
            </div>
            <span className={styles.logoText}>
              VONE<span className={styles.logoAccent}>TIS</span>
            </span>
          </Link>
          <p className={styles.brandDesc}>
            Solusi lengkap jasa akademik & kreatif terpercaya #1 di Indonesia.
          </p>
          <div className={styles.socials}>
            {Object.entries(socialIcons).map(([name, icon]) => (
              <a key={name} href={socialUrls[name] || `https://${name}.com`} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label={name}>
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Layanan Column - 2 Mini Columns for ultra compact vertical height */}
        <div className={styles.layananCol}>
          <h4 className={styles.colTitle}>Layanan</h4>
          <ul className={styles.layananList}>
            {footerLinks.layanan.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.footerLink}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Menu Column */}
        <div className={styles.menuCol}>
          <h4 className={styles.colTitle}>Menu</h4>
          <ul className={styles.linkList}>
            {footerLinks.menu.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.footerLink}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} VONETIS. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
