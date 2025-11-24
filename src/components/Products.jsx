import React, { useState, useMemo } from 'react';

const Products = ({ onAddToCart }) => {
  const products = [
    {
      id: 1,
      title: 'Designer Silk Saree',
      image: 'saree.jpg',
      alt: 'Designer Saree',
      buyPrice: '₹2,999',
      rentPrice: '₹299/day',
      rating: '⭐⭐⭐⭐⭐',
      reviews: '(128 reviews)'
    },
    {
      id: 2,
      title: 'Denim Jacket',
      image: 'denim jacket.jpg',
      alt: 'Denim Jacket',
      buyPrice: '₹2,499',
      rentPrice: '₹299/day',
      rating: '⭐⭐⭐⭐⭐',
      reviews: '(89 reviews)'
    },
    {
      id: 3,
      title: 'Evening Gown',
      image: 'evening gown.jpg',
      alt: 'Evening Gown',
      buyPrice: '₹18,999',
      rentPrice: '₹1,899/day',
      rating: '⭐⭐⭐',
      reviews: '(256 reviews)'
    },
    {
      id: 4,
      title: 'Wedding Lehenga',
      image: 'Lehenga.jpg',
      alt: 'Wedding Lehenga',
      buyPrice: '₹45,999',
      rentPrice: '₹4,599/day',
      rating: '⭐⭐⭐⭐⭐',
      reviews: '(174 reviews)'
    },
    {
      id: 5,
      title: 'Premium Suit',
      image: 'suit.jpg',
      alt: 'Formal Suit',
      buyPrice: '₹25,999',
      rentPrice: '₹2,599/day',
      rating: '⭐⭐⭐⭐⭐',
      reviews: '(92 reviews)'
    },
    {
      id: 6,
      title: 'Party Dress',
      image: 'party dress.jpg',
      alt: 'Party Dress',
      buyPrice: '₹6,999',
      rentPrice: '₹699/day',
      rating: '⭐⭐⭐⭐⭐',
      reviews: '(203 reviews)'
    }
  ];
  const [rentingProduct, setRentingProduct] = useState(null);
  const [rentDays, setRentDays] = useState(1);

  const parseRentPerDay = (rentPriceStr) => {
    if (!rentPriceStr) return 0;
    const digits = rentPriceStr.replace(/[^\d]/g, '');
    return digits ? parseInt(digits, 10) : 0;
  };
  const rentTotal = useMemo(() => {
    if (!rentingProduct) return 0;
    const perDay = parseRentPerDay(rentingProduct.rentPrice);
    const days = Math.max(1, Number(rentDays) || 1);
    return perDay * days;
  }, [rentingProduct, rentDays]);

  const formatINR = (amount) => {
    try {
      return '₹' + new Intl.NumberFormat('en-IN').format(amount);
    } catch {
      return '₹' + amount;
    }
  };

  const openRentModal = (product) => {
    setRentingProduct(product);
    setRentDays(1);
  };

  const closeModal = () => {
    setRentingProduct(null);
    setRentDays(1);
  };

  const handleProceedToCheckout = () => {
  if (!rentingProduct) return;
  const perDay = parseRentPerDay(rentingProduct.rentPrice);
  const days = Math.max(1, Number(rentDays) || 1);
  const totalAmount = perDay * days;

  if (typeof onAddToCart === 'function') {
    onAddToCart({
      id: rentingProduct.id,
      title: rentingProduct.title,
      image: rentingProduct.image,
      alt: rentingProduct.alt,
      ...rentingProduct,
      rent: true,
      rentPerDay: perDay,
      days,
      totalAmount
    });
  }

  closeModal();
};

  return (
    <section className="products" id="products">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.alt} />
              </div>
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <div className="price-options">
                  <div className="price-option buy-option">
                    <div className="option-type">Buy</div>
                    <div className="option-price">{product.buyPrice}</div>
                    <button
                      className="small-btn add-buy"
                      onClick={() => onAddToCart && onAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>

                  <div className="price-option rent-option">
                    <div className="option-type">Rent</div>
                    <div className="option-price">{product.rentPrice}</div>
                    <button
                      className="small-btn rent-btn"
                      onClick={() => openRentModal(product)}
                    >
                      Rent
                    </button>
                  </div>
                </div>

                <div className="product-rating">
                  <span className="stars">{product.rating}</span>
                  <span className="reviews">{product.reviews}</span>
                </div>

                <button
                  className="add-to-cart main-add"
                  onClick={() => onAddToCart && onAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {rentingProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <h3>Rent: {rentingProduct.title}</h3>
            <div className="modal-row">
              <div className="modal-left">
                <img
                  src={rentingProduct.image}
                  alt={rentingProduct.alt}
                  className="modal-image"
                />
              </div>
              <div className="modal-right">
                <p className="modal-sub">Price per day: <strong>{rentingProduct.rentPrice}</strong></p>

                <label className="days-label">
                  Number of days
                  <input
                    type="number"
                    min="1"
                    value={rentDays}
                    onChange={(e) => {
                      const val = Math.max(1, Number(e.target.value) || 1);
                      setRentDays(val);
                    }}
                  />
                </label>

                <p className="total-line">
                  Total rent: <strong>{formatINR(rentTotal)}</strong>
                </p>

                <div className="modal-actions">
                  <button className="btn primary" onClick={handleProceedToCheckout}>
                    Proceed to Checkout
                  </button>
                  <button className="btn ghost" onClick={closeModal}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 20px;
        }

        .section-title {
          font-size: 1.6rem;
          margin-bottom: 16px;
          color: #111827;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 18px;
        }

        .product-card {
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform .15s ease, box-shadow .15s ease;
        }
        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.09);
        }

        .product-image {
          width: 100%;
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f7f7f9;
        }
        .product-image img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        .product-info {
          padding: 12px 14px 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }
        .product-title {
          font-size: 1.05rem;
          margin: 0;
        }

        .price-options {
          display: flex;
          gap: 10px;
          align-items: center;
          flex-wrap: wrap;
        }
        .price-option {
          flex: 1;
          border-radius: 8px;
          padding: 8px;
          background: #fafafa;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          min-width: 130px;
        }
        .option-type {
          font-size: 0.85rem;
          color: #6b7280;
        }
        .option-price {
          font-weight: 600;
        }

        .small-btn {
          padding: 6px 10px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-size: 0.85rem;
          background: #111827;
          color: white;
        }
        .small-btn.rent-btn {
          background: #0b78d1; /* blue */
        }
        .small-btn.add-buy {
          background: #10b981; /* green */
        }

        .product-rating {
          display: flex;
          gap: 8px;
          align-items: center;
          color: #374151;
          font-size: 0.95rem;
        }
        .product-rating .reviews {
          color: #6b7280;
          font-size: 0.85rem;
        }

        /* Main add to cart button */
        .add-to-cart.main-add {
          margin-top: auto;
          padding: 10px 12px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          background: #111827;
          color: #fff;
          font-weight: 600;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(2,6,23,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 20px;
        }
        .modal {
          background: #fff;
          width: 100%;
          max-width: 780px;
          border-radius: 12px;
          padding: 18px;
          box-shadow: 0 18px 60px rgba(2,6,23,0.45);
          animation: pop .16s ease;
        }
        @keyframes pop {
          from { transform: translateY(8px) scale(.995); opacity: 0 }
          to   { transform: translateY(0) scale(1); opacity: 1 }
        }

        .modal-row {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }
        .modal-left {
          width: 40%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .modal-image {
          width: 100%;
          max-height: 180px;
          object-fit: contain;
          border-radius: 8px;
          background: #f7f7f9;
          padding: 8px;
        }
        .modal-right {
          width: 60%;
        }
        .modal-sub {
          margin: 6px 0 10px;
          color: #374151;
        }
        .days-label {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 0.95rem;
          margin-bottom: 10px;
        }
        .days-label input[type="number"] {
          width: 120px;
          padding: 8px 10px;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
          font-size: 1rem;
        }
        .total-line {
          margin: 8px 0 16px;
          font-size: 1.05rem;
        }
        .modal-actions {
          display: flex;
          gap: 10px;
        }
        .btn {
          padding: 10px 14px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-weight: 600;
        }
        .btn.primary {
          background: #0b78d1;
          color: #fff;
        }
        .btn.ghost {
          background: transparent;
          border: 1px solid #e5e7eb;
          color: #111827;
        }

        @media (max-width: 720px) {
          .modal-row {
            flex-direction: column;
          }
          .modal-left, .modal-right {
            width: 100%;
          }
          .product-image {
            height: 160px;
          }
        }
      `}</style>
    </section>
  );
};

export default Products;
