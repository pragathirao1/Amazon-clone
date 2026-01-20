'use client';

import { useCart } from '../../context/CartContext';
import Link from 'next/link';
import { useState } from 'react';

export default function CheckoutPage() {
    const { items } = useCart();
    const subtotal = items.reduce((sum, item) => sum + item.price, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    const [placed, setPlaced] = useState(false);

    if (placed) {
        return (
            <div style={{ minHeight: '100vh', backgroundColor: '#fff', padding: '40px', textAlign: 'center' }}>
                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div style={{ fontSize: '48px', color: '#007600', marginBottom: '20px' }}>✓</div>
                    <h1 style={{ color: '#007600' }}>Order placed, thank you!</h1>
                    <p style={{ margin: '20px 0' }}>Confirmation will be sent to your email.</p>
                    <Link href="/productSearch" style={{ color: '#007185', textDecoration: 'underline' }}>
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fff' }}>
            <div style={{ borderBottom: '1px solid #ddd', padding: '10px 20px', backgroundColor: '#f8f8f8', display: 'flex', justifyContent: 'center' }}>
                <Link href="/productSearch" style={{ fontSize: '24px', fontWeight: 'bold' }}>Amazon Clone</Link>
            </div>

            <div style={{ maxWidth: '1000px', margin: '20px auto', padding: '0 20px', display: 'flex', gap: '40px' }}>
                <div style={{ flex: 1 }}>
                    <h2 style={{ fontSize: '24px', marginBottom: '20px', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>Checkout</h2>

                    <div style={{ marginBottom: '30px' }}>
                        <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>1. Shipping Address</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
                            <input type="text" placeholder="Full Name" style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '3px' }} />
                            <input type="text" placeholder="Street Address" style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '3px' }} />
                            <input type="text" placeholder="City" style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '3px' }} />
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input type="text" placeholder="State" style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '3px', flex: 1 }} />
                                <input type="text" placeholder="Zip Code" style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '3px', flex: 1 }} />
                            </div>
                        </div>
                    </div>

                    <div style={{ marginBottom: '30px' }}>
                        <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>2. Payment Method</h3>
                        <div style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '15px' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold' }}>
                                <input type="radio" name="payment" defaultChecked /> Credit or Debit Card
                            </label>
                            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                                <input type="text" placeholder="Card Number" style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '3px', flex: 2 }} />
                                <input type="text" placeholder="MM/YY" style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '3px', flex: 1 }} />
                                <input type="text" placeholder="CVC" style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '3px', flex: 1 }} />
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>3. Review items and shipping</h3>
                        <div style={{ border: '1px solid #ddd', borderRadius: '4px', padding: '15px' }}>
                            {items.map((item, index) => (
                                <div key={index} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                    <div>
                                        <span style={{ fontWeight: 'bold' }}>{item.name}</span>
                                        <div style={{ fontSize: '12px', color: '#565959' }}>By Amazon</div>
                                        <div style={{ fontSize: '12px', color: '#B12704', fontWeight: 'bold' }}>${item.price.toFixed(2)}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ width: '280px', flexShrink: 0 }}>
                    <div style={{ border: '1px solid #ddd', borderRadius: '4px', padding: '20px', backgroundColor: '#f3f3f3', position: 'sticky', top: '20px' }}>
                        <button
                            style={{ width: '100%', padding: '10px', backgroundColor: '#FFD814', border: '1px solid #FCD200', borderRadius: '8px', cursor: 'pointer', marginBottom: '15px', fontWeight: 'bold' }}
                            onClick={() => setPlaced(true)}
                        >
                            Place your order
                        </button>

                        <div style={{ fontSize: '12px', color: '#565959', textAlign: 'center', marginBottom: '15px' }}>
                            By placing your order, you agree to Amazon's privacy notice and conditions of use.
                        </div>

                        <div style={{ borderTop: '1px solid #ddd', paddingTop: '15px' }}>
                            <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>Order Summary</h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '14px' }}>
                                <span>Items ({items.length}):</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '14px' }}>
                                <span>Shipping & handling:</span>
                                <span>$0.00</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '14px' }}>
                                <span>Total before tax:</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '14px' }}>
                                <span>Estimated tax:</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #ddd', paddingTop: '10px', color: '#B12704', fontWeight: 'bold', fontSize: '18px' }}>
                                <span>Order Total:</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
