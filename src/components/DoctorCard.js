import Image from 'next/image';
import { UserRound, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function DoctorCard({ doctor }) {
  return (
    <article className="doctor-card card">
      <div className="doctor-card__image">
        {doctor.image ? (
          <Image
            src={doctor.image}
            alt={doctor.name}
            fill
            sizes="(max-width: 580px) 100vw, 33vw"
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <UserRound size={65}/>
        )}
      </div>

      <div className="doctor-card__content">
        <span>{doctor.specialty}</span>
        <h3>{doctor.name}</h3>
        <p>{doctor.description}</p>
        <div className="doctor-card__bottom">
          <small>{doctor.experience}</small>
          <Link href="/contacts/#booking" aria-label={`Записаться к врачу ${doctor.name}`}>
            <ArrowUpRight size={19}/>
          </Link>
        </div>
      </div>
    </article>
  );
}
