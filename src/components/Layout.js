import Head from 'next/head';
import Header from './Header';
import Footer from './Footer';

export default function Layout({
  children,
  title = 'МЕДИКА — многопрофильная клиника',
  description = 'Современная медицинская клиника. Консультации специалистов, диагностика и онлайн-запись.'
}) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
      </Head>

      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
