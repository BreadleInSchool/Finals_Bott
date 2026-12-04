import { IonContent, IonHeader, IonPage, IonSearchbar, IonTitle, IonToolbar } from '@ionic/react';
import { useState } from 'react';

import './Tab2.css';

const bakeryItems = [
  {
    name: 'Sourdough Loaf',
    description: 'A slow-fermented crusty loaf with a soft, tangy center.',
    price: 180,
    image: 'photo-1585478259715-876acc5be8eb',
    alt: 'Rustic round sourdough loaf with a golden crust',
  },
  {
    name: 'Butter Croissant',
    description: 'Flaky, golden layers folded with rich, creamy butter.',
    price: 95,
    image: 'photo-1555507036-ab1f4038808a',
    alt: 'Golden flaky croissants fresh from the oven',
  },
  {
    name: 'Cinnamon Roll',
    description: 'A soft swirl of cinnamon sugar finished with a light glaze.',
    price: 110,
    image: 'photo-1509365465985-25d11c17e812',
    alt: 'Fresh cinnamon rolls with a sweet glaze',
  },
  {
    name: 'Chocolate Chip Cookies',
    description: 'Chewy-centered cookies packed with chocolate chunks.',
    price: 75,
    image: 'photo-1499636136210-6f4ee915583e',
    alt: 'Homemade chocolate chip cookies stacked on a plate',
  },
  {
    name: 'Strawberry Cake Slice',
    description: 'Vanilla sponge, whipped cream, and bright strawberries.',
    price: 150,
    image: 'photo-1578985545062-69928b1d9587',
    alt: 'Layered celebration cake decorated with fresh strawberries',
  },
  {
    name: 'Classic Glazed Donut',
    description: 'A pillowy ring donut coated in a delicate vanilla glaze.',
    price: 85,
    image: 'photo-1551024506-0bccd828d307',
    alt: 'Soft glazed donuts arranged on a bakery display',
  },
  {
    name: 'Banana Bread',
    description: 'Moist banana loaf with a tender crumb and toasted walnuts.',
    price: 130,
    image: 'photo-1608198093002-ad4e005484df',
    alt: 'Freshly baked golden loaf of banana bread',
  },
];

const Menu: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const normalizedSearch = searchText.trim().toLowerCase();
  const filteredItems = bakeryItems.filter((item) =>
    `${item.name} ${item.description}`.toLowerCase().includes(normalizedSearch),
  );

  return (
    <IonPage>
      <IonHeader className="store-header">
        <IonToolbar>
          <IonTitle>Our Menu</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="store-content menu-content">
        <section className="menu-heading content-section">
          <p className="eyebrow">From our oven to your table</p>
          <h1>Something freshly baked?</h1>
          <p>Find a new favorite or come back to a classic.</p>
          <IonSearchbar
            className="menu-search"
            value={searchText}
            onIonInput={(event) => setSearchText(event.detail.value ?? '')}
            placeholder="Search breads, pastries..."
            aria-label="Search bakery menu"
            showClearButton="focus"
          />
        </section>

        <section className="menu-grid content-section" aria-label="Bakery menu items">
          {filteredItems.map((item) => (
            <article className="menu-card" key={item.name}>
              <img
                src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=900&q=80`}
                alt={item.alt}
                loading="lazy"
              />
              <div className="menu-card-copy">
                <div className="menu-card-title">
                  <h2>{item.name}</h2>
                  <span className="menu-price">₱{item.price}</span>
                </div>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
          {filteredItems.length === 0 && (
            <p className="menu-empty" role="status">
              No treats found. Try another search.
            </p>
          )}
        </section>
        <footer className="store-footer">© 2026 Ylena&apos;s Bread Store · Made by Ylena Maria Pauline S. Bott.</footer>
      </IonContent>
    </IonPage>
  );
};

export default Menu;
