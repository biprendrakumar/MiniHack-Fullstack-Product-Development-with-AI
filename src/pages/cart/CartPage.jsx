import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import './CartPage.css';

const CartPage = () => {
    const { cart, removeFromCart, clearCart } = useCart();

    const total = useMemo(
        () => cart.reduce((sum, course) => sum + Number(course.price || 0), 0),
        [cart]
    );

    if (cart.length === 0) {
        return (
            <div className="page container cart-page">
                <section className="cart-empty card">
                    <FiShoppingBag className="cart-empty-icon" />
                    <h1>Your cart is empty</h1>
                    <p>Browse courses and enroll to add them here.</p>
                    <Link className="btn btn-primary" to="/courses">Browse Courses</Link>
                </section>
            </div>
        );
    }

    return (
        <div className="page container cart-page">
            <section className="cart-header">
                <div>
                    <p className="eyebrow">Cart</p>
                    <h1>Your learning cart</h1>
                    <p>{cart.length} course{cart.length === 1 ? '' : 's'} ready to enroll</p>
                </div>
                <button className="btn btn-secondary" onClick={clearCart}>Clear cart</button>
            </section>

            <div className="cart-layout">
                <div className="cart-list">
                    {cart.map((course) => (
                        <article key={course.id} className="cart-item card">
                            <img src={course.image} alt={course.title} />
                            <div className="cart-item-body">
                                <p className="cart-category">{course.category}</p>
                                <h3>{course.title}</h3>
                                <p className="cart-instructor">{course.instructor}</p>
                                <div className="cart-item-footer">
                                    <strong>${course.price}</strong>
                                    <div className="cart-item-actions">
                                        <Link className="btn btn-secondary" to={`/course/${course.id}`}>View</Link>
                                        <button
                                            className="btn btn-remove"
                                            onClick={() => removeFromCart(course.id)}
                                            aria-label={`Remove ${course.title}`}
                                        >
                                            <FiTrash2 /> Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <aside className="cart-summary card">
                    <h2>Order summary</h2>
                    <div className="summary-row">
                        <span>Courses</span>
                        <span>{cart.length}</span>
                    </div>
                    <div className="summary-row summary-total">
                        <span>Total</span>
                        <strong>${total.toFixed(2)}</strong>
                    </div>
                    <button className="btn btn-primary checkout-btn">Checkout</button>
                    <Link className="continue-link" to="/courses">Continue shopping</Link>
                </aside>
            </div>
        </div>
    );
};

export default CartPage;
