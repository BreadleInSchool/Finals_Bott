import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonPage,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/react';
import { useState, type FormEvent } from 'react';

import './Tab3.css';

const About: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const customerName = name.trim();
    if (!customerName || !phone.trim() || !message.trim()) {
      return;
    }

    setToastMessage(`Thank you, ${customerName}!`);
    setShowToast(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <IonPage>
      <IonHeader className="store-header">
        <IonToolbar>
          <IonTitle>About Us</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="store-content about-content">
        <section className="about-heading content-section">
          <p className="eyebrow">A neighborhood bakery with heart</p>
          <h1>Made with care, shared with you.</h1>
          <p>
            Ylena&apos;s Bread Store is a small, homegrown bakery built around the simple joy of sharing good food. We
            bake in small batches, use familiar ingredients, and make every loaf and pastry with care. Stop by for your
            everyday bread or reach out to plan a special order.
          </p>
        </section>

        <section className="about-details content-section" aria-label="Bakery information">
          <article className="detail-card">
            <h2>Visit us</h2>
            <p>24 Sampaguita Street, Greenfield Village, Quezon City, Philippines</p>
          </article>
          <article className="detail-card">
            <h2>Opening hours</h2>
            <p>Monday–Saturday: 7:00 AM–6:00 PM</p>
            <p>Sunday: 8:00 AM–2:00 PM</p>
          </article>
          <article className="detail-card">
            <h2>Get in touch</h2>
            <p>
              <a href="tel:+639171234567">+63 917 123 4567</a> (sample number)
            </p>
            <p>Owner: Ylena Maria Pauline S. Bott</p>
          </article>
          <article className="detail-card">
            <h2>Class section</h2>
            <p>1. [CS404]</p>
          </article>
        </section>

        <section className="contact-section content-section">
          <div className="contact-copy">
            <p className="eyebrow">We&apos;d love to hear from you</p>
            <h2>Let&apos;s make something special.</h2>
            <p>Send us a note about an order, a question, or just to say hello.</p>
            <p className="image-credits">
              <strong>Image credits:</strong> Bakery photography from{' '}
              <a href="https://unsplash.com" target="_blank" rel="noreferrer">
                Unsplash
              </a>
              .
            </p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <IonInput
              className="contact-field"
              label="Name"
              labelPlacement="stacked"
              placeholder="Your name"
              value={name}
              onIonInput={(event) => setName(event.detail.value ?? '')}
              required
            />
            <IonInput
              className="contact-field"
              type="tel"
              label="Phone"
              labelPlacement="stacked"
              placeholder="Your phone number"
              value={phone}
              onIonInput={(event) => setPhone(event.detail.value ?? '')}
              required
            />
            <IonTextarea
              className="contact-field"
              label="Message"
              labelPlacement="stacked"
              placeholder="How can we help?"
              value={message}
              onIonInput={(event) => setMessage(event.detail.value ?? '')}
              autoGrow
              rows={4}
              required
            />
            <IonButton className="store-button send-button" type="submit" shape="round">
              Send
            </IonButton>
          </form>
        </section>

        <footer className="store-footer">© 2026 Ylena&apos;s Bread Store · Made by Ylena Maria Pauline S. Bott.</footer>
        <IonToast
          isOpen={showToast}
          message={toastMessage}
          duration={3000}
          position="bottom"
          onDidDismiss={() => setShowToast(false)}
        />
      </IonContent>
    </IonPage>
  );
};

export default About;
