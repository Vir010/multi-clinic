import Link from 'next/link';
import {
  Phone, Mail, MapPin, Clock, ArrowUpRight
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          <div className="footer__brand">
            <Link href="/" className="logo logo--footer">
              <span className="logo__icon">M</span>
              <span>
                <strong>МЕДИКА</strong>
                <small>Многопрофильная клиника</small>
              </span>
            </Link>
            <p>
              Современная медицинская помощь,
              профессиональный подход и забота
              о здоровье каждого пациента.
            </p>
          </div>

          <div className="footer__column">
            <h3>Навигация</h3>
            <Link href="/about/">О клинике</Link>
            <Link href="/services/">Услуги</Link>
            <Link href="/doctors/">Врачи</Link>
            <Link href="/promotions/">Акции</Link>
          </div>

          <div className="footer__column">
            <h3>Пациентам</h3>
            <Link href="/contacts/">Контакты</Link>
            <Link href="/contacts/#booking">Онлайн-запись</Link>
            <Link href="/services/">Каталог услуг</Link>
          </div>

          <div className="footer__column footer__contacts">
            <h3>Контакты</h3>
            <a href="tel:+78000000000"><Phone size={16}/> 8 800 000-00-00</a>
            <a href="mailto:info@example.ru"><Mail size={16}/> info@example.ru</a>
            <span><MapPin size={16}/> Ваш город, адрес клиники</span>
            <span><Clock size={16}/> Ежедневно, 08:00–20:00</span>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} МЕДИКА. Демонстрационный шаблон.</span>
          <Link href="/contacts/">
            Связаться с нами <ArrowUpRight size={15}/>
          </Link>
        </div>
      </div>
    </footer>
  );
}
