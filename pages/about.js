import {
  ShieldCheck, HeartHandshake, Microscope,
  Users, Award, Target
} from 'lucide-react';

import Layout from '@/components/Layout';
import ScrollReveal from '@/components/ScrollReveal';

const values = [
  {
    icon: ShieldCheck,
    title: 'Качество',
    text: 'Ответственный подход к медицинской помощи и соблюдение профессиональных стандартов.'
  },
  {
    icon: HeartHandshake,
    title: 'Забота',
    text: 'Внимательное отношение к потребностям каждого пациента.'
  },
  {
    icon: Microscope,
    title: 'Технологии',
    text: 'Использование современных методов диагностики и обследования.'
  },
  {
    icon: Users,
    title: 'Команда',
    text: 'Взаимодействие специалистов разных направлений.'
  }
];

export default function AboutPage() {
  return (
    <Layout title="О клинике — МЕДИКА">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">О медицинском центре</span>
          <h1>Забота о здоровье — наша ответственность</h1>
          <p>
            Мы создаём пространство современной медицины,
            где профессионализм сочетается с вниманием к человеку.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-intro">
          <ScrollReveal>
            <div className="about-intro__visual">
              <div className="about-intro__symbol">
                <Target size={75}/>
              </div>
              <span>МЕДИКА</span>
              <strong>Здоровье начинается с заботы</strong>
            </div>
          </ScrollReveal>

          <div className="about-intro__content">
            <span className="eyebrow">Наша философия</span>
            <h2>Современный подход к медицине</h2>
            <p>
              Многопрофильная клиника — это единое пространство
              для получения медицинских консультаций,
              диагностики и комплексного сопровождения.
            </p>
            <p>
              Мы стремимся сделать медицинские услуги
              понятными и доступными, обеспечить удобную
              организацию приёма и прозрачную информацию
              о стоимости услуг.
            </p>

            <div className="about-intro__numbers">
              <div><strong>15+</strong><span>медицинских направлений</span></div>
              <div><strong>20+</strong><span>специалистов</span></div>
              <div><strong>100%</strong><span>внимания пациенту</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Наши принципы</span>
            <h2>Ценности, которыми мы руководствуемся</h2>
          </div>

          <div className="grid grid-3 values-grid">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <ScrollReveal key={item.title} delay={index * 0.1}>
                  <article className="value-card card">
                    <Icon size={32}/>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-cta">
          <Award size={45}/>
          <h2>Мы готовы помочь вам сделать следующий шаг к здоровью</h2>
          <p>Ознакомьтесь с направлениями работы клиники.</p>
          <a href="/services/" className="button button--primary">
            Каталог услуг
          </a>
        </div>
      </section>
    </Layout>
  );
}
