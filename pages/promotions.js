import Layout from '@/components/Layout';
import PromotionCard from '@/components/PromotionCard';
import promotions from '@/data/promotions.json';
import { Gift, Info } from 'lucide-react';

export default function PromotionsPage({ items }) {
  return (
    <Layout title="Акции и специальные предложения — МЕДИКА">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Специальные предложения</span>
          <h1>Акции клиники</h1>
          <p>
            Ознакомьтесь с актуальными предложениями
            на медицинские услуги.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="promotions-intro">
            <Gift size={27}/>
            <div>
              <h2>Выгодные предложения</h2>
              <p>Выберите интересующее вас предложение и оставьте заявку.</p>
            </div>
          </div>

          <div className="grid grid-3">
            {items.map(item => (
              <PromotionCard key={item.id} promotion={item}/>
            ))}
          </div>

          <div className="promotions-note">
            <Info size={20}/>
            <p>
              Условия, сроки и возможность совмещения предложений
              уточняются у администратора. Данные в каталоге
              являются демонстрационными.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  return {
    props: {
      items: promotions
    }
  };
}
