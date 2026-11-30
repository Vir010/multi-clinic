import { useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  AlertCircle,
  Send
} from 'lucide-react';

export default function BookingForm({ services = [] }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    comment: ''
  });

  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const update = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const submit = (e) => {
    e.preventDefault();

    const phone = form.phone.replace(/\D/g, '');

    if (phone.length < 10 || phone.length > 15) {
      setStatus('error');
      setMessage('Проверьте правильность номера телефона.');
      return;
    }

    const booking = {
      ...form,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      status: 'Новая заявка'
    };

    try {
      const bookings = JSON.parse(
        localStorage.getItem('clinic_bookings') || '[]'
      );

      bookings.unshift(booking);

      localStorage.setItem(
        'clinic_bookings',
        JSON.stringify(bookings)
      );

      setStatus('success');
      setMessage(
        'Заявка успешно оформлена в демонстрационном режиме!'
      );

      setForm({
        name: '',
        phone: '',
        service: '',
        date: '',
        time: '',
        comment: ''
      });
    } catch {
      setStatus('error');
      setMessage('Не удалось сохранить заявку в браузере.');
    }
  };

  return (
    <div className="booking-form card">
      <div className="booking-form__heading">
        <div className="booking-form__icon">
          <CalendarDays size={27}/>
        </div>
        <div>
          <h2>Онлайн-запись</h2>
          <p>Выберите удобное время для приёма</p>
        </div>
      </div>

      <form onSubmit={submit}>
        <div className="booking-form__grid">
          <div className="form-field">
            <label htmlFor="booking-name">Ваше имя *</label>
            <input
              id="booking-name"
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Введите имя"
              minLength={2}
              maxLength={80}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="booking-phone">Телефон *</label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={update}
              placeholder="+7 (999) 000-00-00"
              maxLength={20}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="booking-service">Услуга *</label>
            <select
              id="booking-service"
              name="service"
              value={form.service}
              onChange={update}
              required
            >
              <option value="">Выберите услугу</option>
              {services.map(service => (
                <option key={service.id} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="booking-date">Дата *</label>
            <input
              id="booking-date"
              name="date"
              type="date"
              min={new Date().toLocaleDateString('en-CA')}
              value={form.date}
              onChange={update}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="booking-time">Время *</label>
            <select
              id="booking-time"
              name="time"
              value={form.time}
              onChange={update}
              required
            >
              <option value="">Выберите время</option>
              {[
                '08:00', '09:00', '10:00', '11:00',
                '12:00', '13:00', '14:00', '15:00',
                '16:00', '17:00', '18:00', '19:00'
              ].map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
          </div>

          <div className="form-field booking-form__comment">
            <label htmlFor="booking-comment">Комментарий</label>
            <textarea
              id="booking-comment"
              name="comment"
              value={form.comment}
              onChange={update}
              placeholder="Дополнительная информация..."
              rows={3}
              maxLength={1000}
            />
          </div>
        </div>

        <label className="booking-form__consent">
          <input type="checkbox" required />
          <span>
            Я согласен(на) на обработку персональных данных
            в демонстрационной форме.
          </span>
        </label>

        <button
          className="button button--primary booking-form__submit"
          type="submit"
        >
          Оформить заявку <Send size={17}/>
        </button>

        {message && (
          <div className={`booking-form__message booking-form__message--${status}`}>
            {status === 'success'
              ? <CheckCircle2 size={19}/>
              : <AlertCircle size={19}/>}
            {message}
          </div>
        )}

        <p className="booking-form__note">
          Демонстрационный режим. Заявка сохраняется только
          в локальном хранилище текущего браузера.
        </p>
      </form>
    </div>
  );
}
