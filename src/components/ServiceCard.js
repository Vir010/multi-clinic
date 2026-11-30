import Link from 'next/link';
import {
  ArrowUpRight, Stethoscope, HeartPulse,
  Scan, TestTube, Brain, Activity
} from 'lucide-react';

const icons = {
  stethoscope: Stethoscope,
  'heart-pulse': HeartPulse,
  scan: Scan,
  'test-tube': TestTube,
  brain: Brain,
  activity: Activity
};

export default function ServiceCard({ service }) {
  const Icon = icons[service.icon] || Stethoscope;

  return (
    <article className="service-card card">
      <div className="service-card__top">
        <div className="service-card__icon">
          <Icon size={27} />
        </div>
        {service.popular && (
          <span className="service-card__badge">Популярное</span>
        )}
      </div>

      <span className="service-card__category">
        {service.category}
      </span>

      <h3>{service.name}</h3>
      <p>{service.description}</p>

      <div className="service-card__meta">
        <span>Стоимость</span>
        <strong>{service.price.toLocaleString('ru-RU')} ₽</strong>
      </div>

      <div className="service-card__meta">
        <span>Продолжительность</span>
        <strong>{service.duration}</strong>
      </div>

      <Link
        href={`/services/${service.slug}/`}
        className="service-card__link"
      >
        Подробнее <ArrowUpRight size={18}/>
      </Link>
    </article>
  );
}
