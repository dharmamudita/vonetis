import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { waLink } from '@/lib/utils';
import styles from './page.module.css';

export const metadata = {
  title: 'Katalog Produk Digital',
  description: 'Lihat pilihan akun AI, API, streaming, musik, dan aplikasi desain di Vonetis. Tanyakan harga dan ketersediaan melalui WhatsApp.',
};

const groups = [
  { id: 'akun', name: 'Akun AI', items: [
    ['ChatGPT', 'gpt.svg'], ['Gemini', 'gemini-color.svg'], ['Claude', 'claude-color.svg'],
  ] },
  { id: 'api', name: 'API', items: [
    ['Gemini API', 'gemini-color.svg'], ['Grok API', 'grok.svg'], ['Qwen API', 'qwen-color.svg'],
    ['DeepSeek API', 'deepseek-color.svg'], ['Codex', 'codex-color.svg'], ['Claude API', 'claude-color.svg'],
  ] },
  { id: 'streaming', name: 'Streaming & Musik', items: [
    ['Netflix', 'netflix.png'], ['Prime Video', 'primevideo.png'], ['YouTube', 'youtube.png'],
    ['Spotify', 'spotify.png'], ['Vidio', 'vidio.png'], ['iQIYI', 'iq.jpg'],
    ['Disney+', 'disneyplus.png'], ['Viu', 'viu.png'],
  ] },
  { id: 'desain', name: 'Desain & Editing', items: [
    ['CapCut', 'capcut.png'], ['Canva', 'canva.jpg'], ['Alight Motion', 'alight-app.jpg'], ['Picsart', 'picsart.png'],
  ] },
];

export default function Catalog() {
  return (
    <div className={styles.catalog}>
      <header className={styles.intro}>
        <h1>Katalog <span className="gradient-text-hero">Produk Digital</span></h1>
        <p>Pilih produk untuk menanyakan harga dan ketersediaan lewat WhatsApp.</p>
        <nav aria-label="Kategori produk">
          {groups.map(({ id, name }) => (
            <a className="btn btn-secondary btn-sm" key={id} href={`#${id}`}>{name}</a>
          ))}
        </nav>
      </header>
      <div className="container">
        {groups.map(({ id, name, items }) => (
          <section key={id} id={id} className={styles.group}>
            <h2>{name}</h2>
            <div className={styles.items}>
              {items.map(([product, icon]) => (
                <a key={product} className={styles.product} target="_blank" rel="noopener noreferrer"
                  href={waLink(`Halo VONETIS, apakah ${product} (${name}) tersedia? Saya ingin tahu pilihan paket dan harganya.`)}>
                  <Image unoptimized src={`/catalog/${icon}`} alt="" width={48} height={48} />
                  <span>{product}<small>Tanya harga</small></span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
