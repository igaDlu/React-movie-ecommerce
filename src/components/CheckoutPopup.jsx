import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const CheckoutPopup = ({ show, handleClose, cartItems, totalPrice, handleCheckout }) => {
  // Lokalne stany dla formularza
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");

  const onConfirm = () => {
    if (!customerName || !email) {
      alert("Please fill in your name and email.");
      return;
    }
    // Przekazujemy obiekt z danymi do funkcji handleCheckout w Cart.js
    handleCheckout({ name: customerName, email: email });
  };

  return (
    <div className="checkoutPopup">
      <Modal show={show} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Complete Your Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Sekcja Formularza */}
          <div className="customer-details mb-4" style={{ padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
            <h5>Customer Information</h5>
            <Form>
              <Form.Group className="mb-2">
                <Form.Label>Full Name</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Enter your name" 
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Email address</Form.Label>
                <Form.Control 
                  type="email" 
                  placeholder="name@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>
            </Form>
          </div>

          <hr />

          {/* Sekcja Produktów */}
          <div className="checkout-items">
            {cartItems.map((item) => (
              <div key={item.id} className="checkout-item" style={{ display: 'flex', marginBottom: '10px' }}>
                <img src={item.imageUrl} alt={item.title} className="cart-item-image" style={{ width: '100px', height: 'auto', marginRight: '15px', objectFit: 'cover' }} />
                <div>
                  <b><p className="mb-1">{item.title}</p></b>
                  <p className="mb-0" style={{ fontSize: '0.9rem' }}>Digital License (1 item)</p>
                  <p className="mb-0 text-muted">${item.price}</p>
                </div>
              </div>
            ))}
            <div className="mt-3">
              <h5 style={{ color: 'black', display: 'flex', justifyContent: 'center', fontSize: '1.3rem', fontWeight: 'bold' }}>
                Total: ${totalPrice}
              </h5>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="success" onClick={onConfirm}>
            Confirm Purchase
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CheckoutPopup;