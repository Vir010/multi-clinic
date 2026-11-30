import Link from 'next/link';
import { ArrowUpRight, Tag } from 'lucide-react';

export default function PromotionCard({ promotion }) {
  return (
    <article className="promotion-card card">
      <div className="promotion-card__top">
        <span className="promotion-card__icon"><Tag size={23}/></span>
        <span className="promotion-card__discount">
          -{promotion.discount}
        </span>
      </div>

      <span className="promotion-card__label">
        {promotion.label}
      </span>

      <h3>{promotion.title}</h3>
      <p>{promotion.description}</p>

      <div className="promotion-card__bottom">
        <small>Действует до {promotion.validUntil}</small>
        <Link href="/contacts/#booking">
          Подробнее <ArrowUpRight size={17}/>
        </Link>
      </div>
    </article>
  );
}
