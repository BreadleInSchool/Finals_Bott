import { IonButton, IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { heartOutline, leafOutline, timeOutline } from 'ionicons/icons';

import './Tab1.css';

const features = [
  {
    icon: leafOutline,
    title: 'Fresh every day',
    description: 'Small-batch baking with fresh ingredients, made each morning.',
  },
  {
    icon: heartOutline,
    title: 'Made with care',
    description: 'Comforting recipes, a little patience, and lots of love in every bite.',
  },
  {
    icon: timeOutline,
    title: 'Easy to enjoy',
    description: 'Pick up a treat for your breakfast, merienda, or your next celebration.',
  },
];

const Home: React.FC = () => (
  <IonPage>
    <IonHeader className="store-header">
      <IonToolbar>
        <IonTitle>Ylena&apos;s Bread Store</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent fullscreen className="store-content home-content">
      <section className="home-hero">
        <img
          className="home-hero-image"
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=2000&q=85"
          alt="Freshly baked artisan loaves arranged on a bakery counter"
        />
        <div className="home-hero-shade" />
        <div className="home-hero-copy">
          <p className="eyebrow">A little warmth, fresh from the oven</p>
          <h1>
            Good bread.
            <br />
            Good days.
          </h1>
          <p>Handcrafted bakes to make your everyday moments a little sweeter.</p>
          <IonButton className="store-button" routerLink="/tab2" shape="round">
            Explore Menu
          </IonButton>
        </div>
      </section>

      <section className="home-intro content-section">
        <p className="eyebrow">Welcome to our kitchen</p>
        <h2>Baked fresh, shared with love.</h2>
        <p>
          Ylena&apos;s Bread Store is a cozy neighborhood bakery serving freshly baked breads and pastries. From a
          simple morning loaf to a sweet afternoon treat, everything is made to bring a little joy to your table.
        </p>
      </section>

      <section className="feature-grid content-section" aria-label="What makes us special">
        {features.map(({ icon, title, description }) => (
          <article className="feature-card" key={title}>
            <span className="feature-icon">
              <IonIcon icon={icon} aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </section>

      <footer className="store-footer">© 2026 Ylena&apos;s Bread Store · Made by Ylena Maria Pauline S. Bott.</footer>
    </IonContent>
  </IonPage>
);

export default Home;
