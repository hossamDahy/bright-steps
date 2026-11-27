import { useState } from 'react';
import { Mail } from 'lucide-react';
import { contactService } from '../../api/contactService.js';

export default function ContactSection() {
  // Controlled form: React هو مصدر الحقيقة لقيم الحقول.
  const [form, setForm] = useState({ name: '', subject: '', email: '', message: '' });
  // حالة الإرسال: idle | loading | success | error (بدل عدة متغيرات منفصلة)
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  // handler واحد لكل الحقول: بنستخدم name الحقل كمفتاح.
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); // نمنع ريفريش الصفحة
    setStatus({ state: 'loading', message: '' });
    try {
      await contactService.send(form);          // الاتصال بالـ .NET في سطر واحد
      setForm({ name: '', subject: '', email: '', message: '' }); // نفضّي الفورم بعد النجاح
      setStatus({ state: 'success', message: 'Your message has been sent. Thank you!' });
    } catch (err) {
      // err.message جاهزة ومفهومة من ApiError
      setStatus({ state: 'error', message: err.message });
    }
  };

  const busy = status.state === 'loading'; // نقفل الزر أثناء الإرسال علشان ما يتبعتش مرتين

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* صف العنوان: اللوجو على الشمال والعنوان في النص زي التصميم */}
<div className="contact__header">
  <img className="contact__logo" src="/images/logo.png" alt="Bright Steps logo" />
  <h2 className="section__title">Need Help? Let’s Get in Touch</h2>
</div>
        <div className="contact">
          <div id="faqs" className="contact__about">
            <h3>About Bright Steps</h3>
            <p>We are an educational platform for children with special needs, providing personalized support and engaging activities.</p>
            <img src="/images/hero-kids.png" alt="" width="220" />
            <h4>Or reach us directly via email:</h4>
            <a className="contact__mail" href="mailto:info@brightsteps.com">
              <Mail size={22} aria-hidden="true" /> info@brightsteps.com
            </a>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
            <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Your email" value={form.email} onChange={handleChange} required />
            {/* textarea بدل input: الرسالة محتاجة أكتر من سطر */}
            <textarea name="message" rows="4" placeholder="Message" value={form.message} onChange={handleChange} required />
            <button type="submit" className="btn btn--primary" disabled={busy}>
              {busy ? 'Sending...' : 'Submit'}
            </button>
            {/* role="status" علشان قارئات الشاشة تنطق النتيجة */}
            {status.message && (
              <p role="status" className={`contact__status contact__status--${status.state}`}>{status.message}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
