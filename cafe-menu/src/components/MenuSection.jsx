import { useEffect, useRef } from 'react';
import './MenuSection.css';

const menuData = [
  {
    category: 'Espresso Bar',
    id: 'espresso',
    items: [
      { name: 'Midnight Ristretto', price: '$4.50', desc: 'A short, dark, and intense shot with deep cacao notes.' },
      { name: 'Velvet Flat White', price: '$5.50', desc: 'Structured espresso folded with micro-foamed milk.' },
      { name: 'Onyx Americano', price: '$4.00', desc: 'Our signature dark roast lengthened with pure spring water.' }
    ]
  },
  {
    category: 'Signature Pours',
    id: 'signatures',
    items: [
      { name: 'Lumina Golden Latte', price: '$6.50', desc: 'Infused with turmeric, ginger, and a hint of wild honey.' },
      { name: 'Smoked Vanilla Macchiato', price: '$6.00', desc: 'House-made madagascar vanilla syrup with a subtle oak smoke.' },
      { name: 'Cold Brew Reserve', price: '$5.50', desc: 'Steeped for 24 hours, served over artisanal ice spheres.' }
    ]
  },
  {
    category: 'Artisan Pastries',
    id: 'pastries',
    items: [
      { name: 'Dark Chocolate Babka', price: '$5.00', desc: 'Braided brioche layered with intense valrhona chocolate.' },
      { name: 'Almond Croissant', price: '$4.50', desc: 'Twice-baked and generously filled with frangipane.' },
      { name: 'Matcha Opera Cake', price: '$7.00', desc: 'Delicate layers of almond sponge, matcha buttercream, and ganache.' }
    ]
  }
];

const MenuSection = () => {
  const sectionRefs = useRef([]);

  useEffect(() => {
    // Simple intersection observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    sectionRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div id="menu" className="menu-container">
      {menuData.map((section, idx) => (
        <section 
          key={section.id} 
          id={section.id}
          className="menu-category fade-section"
          ref={el => sectionRefs.current[idx] = el}
        >
          <h2 className="category-title">{section.category}</h2>
          <div className="menu-grid">
            {section.items.map((item) => (
              <div key={item.name} className="menu-item">
                <div className="item-header">
                  <h3 className="item-name">{item.name}</h3>
                  <div className="item-dots"></div>
                  <span className="item-price">{item.price}</span>
                </div>
                <p className="item-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default MenuSection;
