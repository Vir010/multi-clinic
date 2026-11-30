import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

import Layout from '@/components/Layout';
import ServiceCard from '@/components/ServiceCard';
import services from '@/data/services.json';

export default function ServicesPage({ items }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Все');
  const [sort, setSort] = useState('default');

  const categories = ['Все', ...new Set(items.map(item => item.category))];

  const filtered = useMemo(() => {
    let result = items.filter(item => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      const matchesCategory =
        category === 'Все' || item.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === 'cheap') result.sort((a, b) => a.price - b.price);
    if (sort === 'expensive') result.sort((a, b) => b.price - a.price);
    if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name, 'ru'));

    return result;
  }, [items, search, category, sort]);

  const reset = () => {
    setSearch('');
    setCategory('Все');
    setSort('default');
  };

  return (
    <Layout title="Каталог услуг — МЕДИКА">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Направления клиники</span>
          <h1>Каталог медицинских услуг</h1>
          <p>
            Выберите необходимую услугу и ознакомьтесь
            с информацией о стоимости и продолжительности.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="catalog-toolbar">
            <div className="catalog-search">
              <Search size={20}/>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Поиск медицинских услуг..."
                aria-label="Поиск медицинских услуг"
              />
              {search && (
                <button onClick={() => setSearch('')} aria-label="Очистить поиск">
                  <X size={17}/>
                </button>
              )}
            </div>

            <div className="catalog-sort">
              <SlidersHorizontal size={18}/>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                aria-label="Сортировка услуг"
              >
                <option value="default">По умолчанию</option>
                <option value="cheap">Сначала дешевле</option>
                <option value="expensive">Сначала дороже</option>
                <option value="name">По названию</option>
              </select>
            </div>
          </div>

          <div className="catalog-categories">
            {categories.map(item => (
              <button
                key={item}
                className={category === item ? 'catalog-category active' : 'catalog-category'}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="catalog-result">
            <strong>Найдено услуг: {filtered.length}</strong>
            {(search || category !== 'Все' || sort !== 'default') && (
              <button onClick={reset}>
                Сбросить фильтры <X size={15}/>
              </button>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-3">
              {filtered.map(item => (
                <ServiceCard key={item.id} service={item}/>
              ))}
            </div>
          ) : (
            <div className="catalog-empty">
              <Search size={40}/>
              <h3>Услуги не найдены</h3>
              <p>Попробуйте изменить поисковый запрос или фильтры.</p>
              <button className="button button--primary" onClick={reset}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  return {
    props: {
      items: services
    }
  };
}
