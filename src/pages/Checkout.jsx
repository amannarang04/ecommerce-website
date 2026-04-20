import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { formatPrice } from '../utils/helpers';
import '../styles/Checkout.css';

// Validation schema
const checkoutSchema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone number is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zipCode: yup.string().required('ZIP code is required'),
  cardNumber: yup
    .string()
    .required('Card number is required')
    .matches(/^\d{16}$/, 'Card number must be 16 digits'),
  expiryDate: yup
    .string()
    .required('Expiry date is required')
    .matches(/^\d{2}\/\d{2}$/, 'Use MM/YY format'),
  cvv: yup
    .string()
    .required('CVV is required')
    .matches(/^\d{3}$/, 'CVV must be 3 digits'),
});

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, calculateTotal, calculateTax, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(checkoutSchema),
  });

  const subtotal = calculateTotal();
  const tax = calculateTax();
  const total = subtotal + tax;

  const onSubmit = async (data) => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setOrderPlaced(true);
      clearCart();
      setTimeout(() => {
        navigate('/');
      }, 3000);
    }, 2000);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="container">
          <p>No items in cart. Add items before checking out.</p>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="order-success">
            <h1>✓ Order Placed Successfully!</h1>
            <p>Thank you for your purchase.</p>
            <p>You will be redirected to home page...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>

        <div className="checkout-wrapper">
          {/* Checkout Form */}
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit(onSubmit)} className="checkout-form">
              {/* Billing Information */}
              <fieldset>
                <legend>Billing Information</legend>

                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input {...register('firstName')} type="text" />
                    {errors.firstName && (
                      <span className="error">{errors.firstName.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Last Name</label>
                    <input {...register('lastName')} type="text" />
                    {errors.lastName && (
                      <span className="error">{errors.lastName.message}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input {...register('email')} type="email" />
                  {errors.email && (
                    <span className="error">{errors.email.message}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input {...register('phone')} type="tel" />
                  {errors.phone && (
                    <span className="error">{errors.phone.message}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <input {...register('address')} type="text" />
                  {errors.address && (
                    <span className="error">{errors.address.message}</span>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input {...register('city')} type="text" />
                    {errors.city && (
                      <span className="error">{errors.city.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>ZIP Code</label>
                    <input {...register('zipCode')} type="text" />
                    {errors.zipCode && (
                      <span className="error">{errors.zipCode.message}</span>
                    )}
                  </div>
                </div>
              </fieldset>

              {/* Payment Information */}
              <fieldset>
                <legend>Payment Information</legend>

                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    {...register('cardNumber')}
                    type="text"
                    placeholder="1234 5678 9012 3456"
                  />
                  {errors.cardNumber && (
                    <span className="error">{errors.cardNumber.message}</span>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      {...register('expiryDate')}
                      type="text"
                      placeholder="MM/YY"
                    />
                    {errors.expiryDate && (
                      <span className="error">{errors.expiryDate.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      {...register('cvv')}
                      type="text"
                      placeholder="123"
                    />
                    {errors.cvv && (
                      <span className="error">{errors.cvv.message}</span>
                    )}
                  </div>
                </div>
              </fieldset>

              <button
                type="submit"
                disabled={isProcessing}
                className="submit-btn"
              >
                {isProcessing ? 'Processing...' : 'Place Order'}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="summary-items">
              {cartItems.map((item) => (
                <div key={item.id} className="summary-item-row">
                  <span>
                    {item.title.substring(0, 20)}... x {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row">
              <span>Subtotal:</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="summary-row">
              <span>Tax (10%):</span>
              <span>{formatPrice(tax)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping:</span>
              <span className="free">FREE</span>
            </div>

            <div className="summary-total">
              <span>Total:</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
