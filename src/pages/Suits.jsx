import React from 'react';
import { useCart } from '../components/CartContext';

const suitsItems = [
  { id: 1, name: "Pink colours Frwak suit", price: 190.98, category: "Suits", image: "pic8.png" },
  { id: 2, name: "Blue colours Frwak suit", price: 189.98, category: "Suits", image: "pic9.png" },
  { id: 3, name: "Pink  suit", price: 178.98, category: "Suits", image: "pic10.png" },
  { id: 4, name: "Plazo  suit", price: 150.98, category: "Suits", image: "pic11.png" },
  { id: 5, name: "Pink Plazo suit", price: 190.98, category: "Suits", image: "pic12.png" },
  { id: 6, name: "Parrot colour  suit", price: 90.98, category: "Suits", image: "pic7.png" },
  { id: 7, name: "Punjabi suit", price: 190.98, category: "Suits", image: "pic5.png" },
  { id: 8, name: "Designer suit", price: 143.98, category: "Suits", image: "pic6.png" },
  { id: 9, name: "Peach Colour suit", price: 69.98, category: "Suits", image: "pic4.png" },
  { id: 10, name: "Pink brended suit", price: 290.98, category: "Suits", image: "pic2.png" },
  { id: 11, name: "Brended suit", price: 199.98, category: "Suits", image: "pic1.png" },
  { id: 12, name: "Latests Punjabi Suit", price: 200.98, category: "Suits", image: "pic3.png" },
];

const Suits = () => {
  const { addToCart } = useCart();

  return (
    <div>
      <div style={{
        textAlign: 'center',
        marginBottom: '3rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '3rem',
        borderRadius: '20px',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Women's Suits Collection</h1>
        <p>Elevate your style with our elegant blazers and suits</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '2rem'
      }}>
        {suitsItems.map(item => (
          <div key={item.id} style={{ background: 'white', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
            <img src={item.image} alt={item.name} style={{ width: '100%', height: '350px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem' }}>
              <h3>{item.name}</h3>
              <p style={{ color: '#667eea' }}>{item.category}</p>
              <p style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#667eea' }}>${item.price}</p>
              <button onClick={() => addToCart(item)} style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '0.7rem 1.5rem',
                borderRadius: '25px',
                width: '100%',
                cursor: 'pointer'
              }}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Suits;