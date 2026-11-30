import Link from 'next/link';
import {
  ArrowLeft, Clock3, Wallet, CheckCircle2,
  CalendarDays, ArrowRight
} from 'lucide-react';

import Layout from '@/components/Layout';
import BookingForm from '@/components/BookingForm';
import ServiceCard from '@/components/ServiceCard';

import services from '@/data/services.json';

export default function ServicePage({ service, related }) {
  return (
    <Layout title={`${service.name} — МЕДИКА`}>
      <section className="page-hero">
        <div className="container">
          <Link href="/services/" className="back-link">
            <ArrowLeft size={17}/> Все услуги
          </Link>
          <span className="eyebrow">{service.category}</span>
          <h1>{service.name}</h1>
          <p>{service.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container service-detail">
          <div className="service-detail__main">
            <span className="eyebrow">Информация об услуге</span>
            <h2>Что входит в услугу</h2>

            <div className="service-detail__list">
              {service.details.map((detail, index) => (
                <div key={index}>
                  <CheckCircle2 size={20}/>
                  <span>{detail}</span>
                </div>
              ))}
            </div>

            <div className="service-detail__preparation">
              <h3>Подготовка к приёму</h3>
              <p>{service.preparation}</p>
            </div>

            <div className="service-detail__booking">
              <h3>Хотите записаться?</h3>
              <p>Оставьте заявку на удобное для вас время.</p>
              <a href="#booking" className="button button--primary">
                Записаться <ArrowRight size={17}/>
              </a>
            </div>
          </div>

          <aside className="service-detail__aside card">
            <span>Стоимость услуги</span>
            <strong className="service-detail__price">
              {service.price.toLocaleString('ru-RU')} ₽
            </strong>

            <div className="service-detail__aside-row">
              <Clock3 size={19}/>
              <span>{service.duration}</span>
            </div>

            <div className="service-detail__aside-row">
              <Wallet size={19}/>
              <span>Стоимость указана за услугу</span>
            </div>

            <a href="#booking" className="button button--primary">
              <CalendarDays size={17}/> Записаться
            </a>

            <small>
              Итоговая стоимость уточняется у администратора клиники.
            </small>
          </aside>
        </div>
      </section>

      <section className="section section--gray" id="booking">
        <div className="container booking-section">
          <div className="booking-section__info">
            <span className="eyebrow">Онлайн-запись</span>
            <h2>Запись на услугу «{service.name}»</h2>
            <p>Выберите удобную дату и время для обращения.</p>
          </div>
          <BookingForm services={services}/>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Вам также может подойти</span>
              <h2>Похожие услуги</h2>
            </div>
            <div className="grid grid-3">
              {related.map(item => (
                <ServiceCard key={item.id} service={item}/>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}

export async function getStaticPaths() {
  return {
    paths: services.map(service => ({
      params: { slug: service.slug }
    })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const service = services.find(item => item.slug === params.slug);

  if (!service) {
    return { notFound: true };
  }

  return {
    props: {
      service,
      related: services
        .filter(item => item.category === service.category && item.id !== service.id)
        .slice(0, 3)
    }
  };
}
