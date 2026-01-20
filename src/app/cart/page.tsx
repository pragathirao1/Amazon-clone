'use client';

import Header from '../../components/Header';
import { useCart } from '../../context/CartContext';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
    const { items, removeFromCart } = useCart();

    const subtotal = items.reduce((sum, item) => sum + item.price, 0);

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#EAEDED' }}>
            <Header />
            <div className="cart-page">
                <div className="cart-items-container">
                    <div className="cart-header">
                        <h1>Shopping Cart</h1>
                        {items.length === 0 && <p>Your Amazon Cart is empty.</p>}
                    </div>

                    {items.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="cart-item">
                            <div className="cart-item-image">
                                <Link href={`/productDetail?productId=${item.id}`}>
                                    <Image
                                        src={item.image_url}
                                        alt={item.name}
                                        width={180}
                                        height={180}
                                    />
                                </Link>
                            </div>
                            <div className="cart-item-details">
                                <Link href={`/productDetail?productId=${item.id}`}>
                                    <h2 className="cart-item-title">{item.name}</h2>
                                </Link>
                                <div className="in-stock">In Stock</div>
                                <div className="gift-option">
                                    <input type="checkbox" id={`gift-${index}`} />
                                    <label htmlFor={`gift-${index}`} style={{ marginLeft: '5px', fontSize: '12px' }}>This is a gift</label>
                                </div>
                                <div className="cart-actions">
                                    <span
                                        className="action-link"
                                        onClick={() => removeFromCart(index)}
                                    >
                                        Delete
                                    </span>
                                    <span className="separator" style={{ margin: '0 10px', color: '#ddd' }}>|</span>
                                    <span className="action-link">
                                        Save for later
                                    </span>
                                    <span className="separator" style={{ margin: '0 10px', color: '#ddd' }}>|</span>
                                    <span className="action-link">
                                        Compare with similar items
                                    </span>
                                </div>
                                <div className="cart-item-price">
                                    ${item.price.toFixed(2)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {items.length > 0 && (
                    <div className="cart-subtotal-panel">
                        <div className="subtotal-text">
                            Subtotal ({items.length} items): <span className="subtotal-amount">${subtotal.toFixed(2)}</span>
                        </div>
                        <Link href="/checkout">
                            <button className="checkout-button">Proceed to checkout</button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
