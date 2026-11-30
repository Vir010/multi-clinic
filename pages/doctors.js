import Layout from '@/components/Layout';
import DoctorCard from '@/components/DoctorCard';
import doctors from '@/data/doctors.json';

export default function DoctorsPage({ items }) {
  return (
    <Layout title="Наши врачи — МЕДИКА">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Наша команда</span>
          <h1>Специалисты клиники</h1>
          <p>
            Познакомьтесь с медицинскими специалистами
            и выберите подходящее направление консультации.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="doctors-intro">
            <strong>{items.length}</strong>
            <span>специалистов в демонстрационном каталоге</span>
          </div>

          <div className="grid grid-3">
            {items.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor}/>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  return {
    props: {
      items: doctors
    }
  };
}
