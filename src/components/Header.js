import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, CalendarDays, Activity } from 'lucide-react';

const navigation = [
  { label: 'Главная', href: '/' },
  { label: 'О клинике', href: '/about/' },
  { label: 'Услуги', href: '/services/' },
  { label: 'Врачи', href: '/doctors/' },
  { label: 'Акции', href: '/promotions/' },
  { label: 'Контакты', href: '/contacts/' }
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo__icon"><Activity size={25} /></span>
          <span>
            <strong>МЕДИКА</strong>
            <small>Многопрофильная клиника</small>
          </span>
        </Link>

        <nav className={`header__nav ${open ? 'header__nav--open' : ''}`}>
          {navigation.map(item => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header__actions">
          <a href="tel:+78000000000" className="header__phone">
            <Phone size={17} />
            <span>8 800 000-00-00</span>
          </a>

          <Link href="/contacts/#booking" className="button button--primary header__booking">
            <CalendarDays size={17} />
            Записаться
          </Link>
        </div>

        <button
          className="header__mobile"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
