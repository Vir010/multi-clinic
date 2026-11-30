import Layout from '@/components/Layout';
import BookingForm from '@/components/BookingForm';
import services from '@/data/services.json';

import {
  Phone, Mail, MapPin, Clock, MessageCircle
} from 'lucide-react';

export default function ContactsPage() {
  return (
    <Layout title="Контакты и онлайн-запись — МЕДИКА">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Связь с клиникой</span>
          <h1>Контакты и запись на приём</h1>
          <p>
            Выберите удобный способ связи или оставьте
            заявку через форму онлайн-записи.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contacts-grid">
            <article className="contact-item card">
              <Phone size={26}/>
              <h3>Телефон</h3>
              <a href="tel:+78000000000">8 800 000-00-00</a>
              <span>Для консультаций и записи</span>
            </article>

            <article className="contact-item card">
              <Mail size={26}/>
              <h3>Электронная почта</h3>
              <a href="mailto:info@example.ru">info@example.ru</a>
              <span>Для обращений и вопросов</span>
            </article>

            <article className="contact-item card">
              <MapPin size={26}/>
              <h3>Адрес</h3>
              <span>Ваш город, адрес клиники</span>
              <span>Уточните расположение перед посещением</span>
            </article>

            <article className="contact-item card">
              <Clock size={26}/>
              <h3>Время работы</h3>
              <strong>08:00–20:00</strong>
              <span>Ежедневно</span>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--gray" id="booking">
        <div className="container booking-section">
          <div className="booking-section__info">
            <span className="eyebrow">Онлайн-запись</span>
            <h2>Оставьте заявку на приём</h2>
            <p>
              Заполните необходимые поля. После отправки
              заявки администратор свяжется с вами
              для подтверждения времени.
            </p>

            <div className="booking-section__feature">
              <MessageCircle size={23}/>
              <span>Обратная связь по оставленной заявке</span>
            </div>
          </div>

          <BookingForm services={services}/>
        </div>
      </section>
    </Layout>
  );
}
