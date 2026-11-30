import Link from 'next/link';
import {
  ArrowRight, ShieldCheck, Clock3, HeartHandshake,
  Stethoscope, CalendarDays, Award, ChevronRight
} from 'lucide-react';

import Layout from '@/components/Layout';
import ScrollReveal from '@/components/ScrollReveal';
import ServiceCard from '@/components/ServiceCard';
import DoctorCard from '@/components/DoctorCard';
import PromotionCard from '@/components/PromotionCard';
import BookingForm from '@/components/BookingForm';

import services from '@/data/services.json';
import doctors from '@/data/doctors.json';
import promotions from '@/data/promotions.json';

export default function Home() {
  const popularServices = services.filter(item => item.popular);

  return (
    <Layout>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="hero__eyebrow">
              <span className="hero__dot"></span>
              Здоровье — наша главная ценность
            </span>

            <h1>
              Современная медицина.
              <span> Внимание к каждому.</span>
            </h1>

            <p>
              Комплексный подход к вашему здоровью.
              Квалифицированные специалисты, современная
              диагностика и комфортное обслуживание.
            </p>

            <div className="hero__actions">
              <Link href="/contacts/#booking" className="button button--primary">
                Записаться на приём <ArrowRight size={18}/>
              </Link>

              <Link href="/services/" className="button button--outline">
                Наши услуги
              </Link>
            </div>

            <div className="hero__stats">
              <div>
                <strong>15+</strong>
                <span>направлений</span>
              </div>
              <div>
                <strong>20+</strong>
                <span>специалистов</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>забота о пациентах</span>
              </div>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__visual-main">
              <div className="hero__visual-icon">
                <Stethoscope size={65}/>
              </div>
              <span>МЕДИЦИНА</span>
              <strong>Профессионализм и забота</strong>
            </div>

            <div className="hero__floating hero__floating--top">
              <ShieldCheck size={25}/>
              <span><strong>Качественная помощь</strong><small>Внимание к деталям</small></span>
            </div>

            <div className="hero__floating hero__floating--bottom">
              <CalendarDays size={25}/>
              <span><strong>Онлайн-запись</strong><small>Удобное время приёма</small></span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ScrollReveal>
            <div className="section-heading">
              <span className="eyebrow">Наши преимущества</span>
              <h2>Медицина, которой можно доверять</h2>
              <p>
                Мы создаём комфортные условия для пациентов
                на каждом этапе обращения в клинику.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-3 advantages">
            <ScrollReveal>
              <article className="advantage card">
                <ShieldCheck size={32}/>
                <h3>Профессионализм</h3>
                <p>Компетентные специалисты и внимательное отношение к каждому пациенту.</p>
              </article>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <article className="advantage card">
                <Clock3 size={32}/>
                <h3>Экономия времени</h3>
                <p>Удобная онлайн-запись и организованный процесс обслуживания.</p>
              </article>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <article className="advantage card">
                <HeartHandshake size={32}/>
                <h3>Комплексный подход</h3>
                <p>Консультации, диагностика и сопровождение пациентов.</p>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <div className="section-heading section-heading--row">
            <div>
              <span className="eyebrow">Медицинские направления</span>
              <h2>Популярные услуги</h2>
              <p>Выберите необходимое направление медицинской помощи.</p>
            </div>

            <Link href="/services/" className="text-link">
              Все услуги <ChevronRight size={18}/>
            </Link>
          </div>

          <div className="grid grid-3">
            {popularServices.map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 0.08}>
                <ServiceCard service={service}/>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading--row">
            <div>
              <span className="eyebrow">Наша команда</span>
              <h2>Специалисты клиники</h2>
              <p>Врачи, которые внимательно относятся к вашему здоровью.</p>
            </div>
            <Link href="/doctors/" className="text-link">
              Все врачи <ChevronRight size={18}/>
            </Link>
          </div>

          <div className="grid grid-3">
            {doctors.map((doctor, index) => (
              <ScrollReveal key={doctor.id} delay={index * 0.1}>
                <DoctorCard doctor={doctor}/>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Специальные предложения</span>
            <h2>Актуальные акции</h2>
            <p>Выгодные предложения на медицинские услуги.</p>
          </div>

          <div className="grid grid-3">
            {promotions.map((promotion, index) => (
              <ScrollReveal key={promotion.id} delay={index * 0.1}>
                <PromotionCard promotion={promotion}/>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container booking-section">
          <div className="booking-section__info">
            <span className="eyebrow">Запись на приём</span>
            <h2>Забота о здоровье начинается с первого шага</h2>
            <p>
              Заполните форму, выберите удобное время,
              и наш администратор свяжется с вами.
            </p>
            <div className="booking-section__feature">
              <Award size={23}/>
              <span>Удобная запись без посещения клиники</span>
            </div>
          </div>

          <BookingForm services={services}/>
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  return {
    props: {
      generatedAt: new Date().toISOString()
    }
  };
}
