import { useOutletContext } from 'react-router-dom';
import { Mail, Instagram, Facebook, Music2 } from 'lucide-react';

export default function Contact() {
  const { business: b } = useOutletContext();
  const s = b.storeSettings;
  const email = s.contactEmail || b.email;

  const social = (value) => (/^https:\/\//i.test(value?.trim() || '') ? value.trim() : '');
  const handle = (url) => `@${url.split('?')[0].replace(/\/+$/, '').split('/').pop().replace('@', '')}`;

  const cards = [
    { Icon: Mail, title: 'Email us', text: 'Send us a message directly', href: email && `mailto:${email}`, label: email },
    ...[
      { Icon: Instagram, title: 'Instagram', text: 'See our latest collections', href: social(s.instagram) },
      { Icon: Music2, title: 'TikTok', text: 'Watch our latest videos', href: social(s.tiktok) },
      { Icon: Facebook, title: 'Facebook', text: 'Join our community', href: social(s.facebook) },
    ].map((c) => ({ ...c, label: c.href && (c.href.includes('profile.php') ? 'Visit our page' : handle(c.href)) })),
  ].filter((c) => c.href);

  return (
    <section className="connect">
      <h1>Contact us</h1>
      <div className="connect__box">
        <h2>Connect with {b.name}</h2>
        <div className="connect__grid">
          {cards.map(({ Icon, title, text, href, label }) => (
            <a key={title} className="connect__card" href={href} {...(href.startsWith('https') && { target: '_blank', rel: 'noreferrer' })}>
              <span className="connect__icon"><Icon size={22} aria-hidden="true" /></span>
              <strong>{title}</strong>
              <span>{text}</span>
              <b>{label}</b>
            </a>
          ))}
        </div>
        <p className="connect__note">We’d love to hear from you! Reach out through any of these channels.</p>
      </div>
      <p>{[s.contactPhone || b.phone, b.address].filter(Boolean).join(' | ')}</p>
    </section>
  );
}