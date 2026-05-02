'use client'
import styles from './page.module.css'
import Image from 'next/image'

const services = [
  { name: 'Corte', desc: 'Técnica Pivot Point para um corte personalizado e preciso', icon: '✂️' },
  { name: 'Luzes', desc: 'Iluminação e mechas com técnica refinada', icon: '✨' },
  { name: 'Coloração', desc: 'Coloração completa com produtos de alta performance', icon: '🎨' },
  { name: 'Manicure', desc: 'Unhas impecáveis com acabamento profissional', icon: '💅' },
]

export default function Home() {
  return (
    <main className={styles.main}>

      <nav className={styles.nav}>
        <span className={styles.navLogo}>VF</span>
        <a href="https://wa.me/message/HJCXZODVSC4JC1" target="_blank" rel="noopener noreferrer" className={styles.navBtn}>
          Agendar
        </a>
      </nav>

      <section className={styles.hero} style={{ position: 'relative' }}>
        <div className={styles.heroOverlay} />
        <Image src="/salon.png" alt="Salão Valéria Fiuza" fill style={{ objectFit: 'cover', objectPosition: 'center' }} priority />
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>Cabeleireira & Manicure · Piracicaba</p>
          <h1 className={styles.heroTitle}>Valéria<br /><em>Fiuza</em></h1>
          <p className={styles.heroSlogan}>Cuidado e Autenticidade</p>
          <p className={styles.heroHours}>⏰ Seg a Sáb · 7h30 às 19h30</p>
          <div className={styles.heroBtns}>
            <a href="https://wa.me/message/HJCXZODVSC4JC1" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
              Agendar horário
            </a>
            <a href="https://instagram.com/fiuza_valeria" target="_blank" rel="noopener noreferrer" className={styles.btnSecondary}>
              Ver trabalhos
            </a>
          </div>
        </div>
      </section>

      <section className={styles.strip}>
        <div className={styles.stripItem}>
          <strong>Especialista Pivot Point</strong>
          <span>Cortes com técnica certificada</span>
        </div>
        <div className={styles.stripDivider} />
        <div className={styles.stripItem}>
          <strong>15.4k seguidores</strong>
          <span>Referência em Piracicaba</span>
        </div>
        <div className={styles.stripDivider} />
        <div className={styles.stripItem}>
          <strong>Seg–Sáb</strong>
          <span>7h30 às 19h30</span>
        </div>
      </section>

      <section className={styles.services}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Serviços</span>
          <h2 className={styles.sectionTitle}>O que eu faço</h2>
          <p className={styles.sectionDesc}>Atendimento personalizado para realçar a sua beleza única.</p>
        </div>
        <div className={styles.grid}>
          {services.map((s) => (
            <div key={s.name} className={styles.card}>
              <span className={styles.cardIcon}>{s.icon}</span>
              <h3 className={styles.cardTitle}>{s.name}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.gallery}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Portfólio</span>
          <h2 className={styles.sectionTitle}>Transformações</h2>
        </div>
        <div className={styles.galleryGrid}>
          <div className={styles.galleryMain} style={{ position: 'relative' }}>
            <Image src="/img2.png" alt="Salão Valéria Fiuza" fill style={{ objectFit: 'cover', objectPosition: 'center' }} />
          </div>
          <div className={styles.gallerySmall} style={{ position: 'relative' }}>
            <Image src="/client1.png" alt="Resultado corte infantil" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
          </div>
          <div className={styles.gallerySmall} style={{ position: 'relative' }}>
            <Image src="/client2.png" alt="Resultado coloração" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Pronta para se transformar?</h2>
          <p className={styles.ctaDesc}>Agende seu horário pelo WhatsApp e garanta seu atendimento exclusivo.</p>
          <a href="https://wa.me/message/HJCXZODVSC4JC1" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
            Falar no WhatsApp
          </a>
        </div>
      </section>

      <section className={styles.contact}>
        <div className={styles.contactGrid}>
          <div className={styles.contactItem}>
            <span className={styles.contactLabel}>Endereço</span>
            <a href="https://maps.google.com/?q=Av.+Orlândia,+508+Piracicaba" target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
              Av. Orlândia, 508 — Piracicaba
            </a>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.contactLabel}>Telefone</span>
            <a href="tel:+5519998635177" className={styles.contactValue}>(19) 99863-5177</a>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.contactLabel}>Instagram</span>
            <a href="https://instagram.com/fiuza_valeria" target="_blank" rel="noopener noreferrer" className={styles.contactValue}>@fiuza_valeria</a>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.contactLabel}>Horário</span>
            <span className={styles.contactValue}>Seg–Sáb · 7h30 às 19h30</span>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>© 2025 Valéria Fiuza Hair Style · Piracicaba</span>
      </footer>

    </main>
  )
}
