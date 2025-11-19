import React, { useState } from 'react';

const Header = ({ cartCount, onCartClick }) => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [loggedInName, setLoggedInName] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const openModal = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const closeModal = () => {
    setShowAuthModal(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // API CALL
  const handleSubmit = async () => {
    const url =
      authMode === "signin"
        ? "http://localhost:5000/api/auth/signin"
        : "http://localhost:5000/api/auth/signup";

    const payload =
      authMode === "signin"
        ? { email: formData.email, password: formData.password }
        : { name: formData.name, email: formData.email, password: formData.password };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      setLoggedInName(data.user?.name || formData.name);

      setShowAuthModal(false);
      setShowSuccessModal(true);

    } catch {
      alert("Server Error");
    }
  };

  return (
    <>
      <header>
        <nav className="container">
          <div className="logo">
            <span className="logo-text">Clyra</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <a href="#cart" className="cart-icon" onClick={(e) => { e.preventDefault(); onCartClick(); }}>
            🛒 Cart
            <span className="cart-count">{cartCount}</span>
          </a>

          <button className="cart-icon" onClick={() => openModal('signin')}>
            Enter
          </button>

          <div className="mobile-menu">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </nav>
      </header>

      {/* AUTH MODAL */}
      {showAuthModal && (
        <div className="auth-modal-overlay" onClick={closeModal}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>×</button>

            {authMode === 'signin' ? (
              <div className="signin-form">
                <h2>Sign In</h2>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  onChange={handleChange}
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  onChange={handleChange}
                />
                <button className="submit-btn" onClick={handleSubmit}>
                  Sign In
                </button>
                <p>
                  Don't have an account?{' '}
                  <span className="switch-link" onClick={() => openModal('signup')}>
                    Create one
                  </span>
                </p>
              </div>
            ) : (
              <div className="signup-form">
                <h2>Register</h2>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  onChange={handleChange}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  onChange={handleChange}
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  onChange={handleChange}
                />
                <button className="submit-btn" onClick={handleSubmit}>
                  Sign Up
                </button>
                <p>
                  Already have an account?{' '}
                  <span className="switch-link" onClick={() => openModal('signin')}>
                    Sign In
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUCCESS MODAL - Uses SAME STYLING (no css change) */}
      {showSuccessModal && (
        <div className="auth-modal-overlay" onClick={() => setShowSuccessModal(false)}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowSuccessModal(false)}>×</button>

            <h2 style={{ textAlign: "center" }}>Success 🎉</h2>
            <p style={{ textAlign: "center", marginTop: "10px", marginBottom: "20px" }}>
              Welcome <b>{loggedInName}</b>!<br />You have logged in successfully.
            </p>

            <button className="submit-btn" onClick={() => setShowSuccessModal(false)}>
              Continue
            </button>
          </div>
        </div>
      )}

      {/* YOUR ORIGINAL CSS BELOW – UNTOUCHED */}
      <style>{`
  .auth-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
  }

  .auth-modal {
    background: #fff;
    padding: 30px;
    width: 380px;
    border-radius: 12px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
    position: relative;
    animation: fadeIn 0.25s ease-in-out;
  }

  .close-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    background: transparent;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #333;
  }

  .auth-modal input {
    width: 100%;
    padding: 12px;
    margin: 10px 0;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 15px;
  }

  .submit-btn {
    width: 100%;
    padding: 12px;
    background: #007bff;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    cursor: pointer;
    margin-top: 10px;
  }

  .submit-btn:hover {
    background: #005fcc;
  }

  .switch-link {
    color: #007bff;
    cursor: pointer;
    font-weight: 600;
  }

  .switch-link:hover {
    text-decoration: underline;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
    .auth-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

/* Modal Box */
.auth-modal {
  background: #fff;
  padding: 30px;
  width: 380px;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  position: relative;
  animation: fadeIn 0.25s ease-in-out;
}

/* Close Button */
.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: transparent;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #333;
}

/* Inputs */
.auth-modal input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 15px;
}

/* Buttons */
.submit-btn {
  width: 100%;
  padding: 12px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
}

.submit-btn:hover {
  background: #005fcc;
}

/* Switch Link */
.switch-link {
  color: #007bff;
  cursor: pointer;
  font-weight: 600;
}

.switch-link:hover {
  text-decoration: underline;
}

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
`}
      </style>
    </>
  );
};

export default Header;