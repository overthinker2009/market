import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js"; 
import styles from "./Cart.module.css";


const stripePromise = loadStripe("pk_test_51QXjjjKzvPEcfwUH9xKxV5owv5tL1uj6fZiH6mXRGtKWokc3JistScNo6mM4CAu2JOjkV45xLSWpD8szGM3sNmdt00yIgEiI4I");

export default function Cart() {
  const [items, setItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const [cartRes, addressRes] = await Promise.all([
        api.get("/cart"),
        api.get("/address"),
      ]);
      setItems(cartRes.data);
      setAddresses(addressRes.data);
      if (addressRes.data.length) {
        setSelectedAddress(addressRes.data[0]._id);
      }
    } finally {
      setLoading(false);
    }
  }

  async function updateQty(productId, qty) {
    await api.post("/cart/update", { productId, qty });
    load();
  }

  async function remove(productId) {
    await api.post("/cart/remove", { productId });
    load();
  }

async function checkout() {
  if (!selectedAddress) {
    alert("Please select an address for delivery.");
    return;
  }

  try {

    const res = await api.post("/orders/checkout", {
      addressId: selectedAddress,
    });


    if (res.data.url) {
      window.location.href = res.data.url;
    } else {
      console.error("Missing Stripe session URL in response:", res.data);
      alert("Error creating checkout session.");
    }
  } catch (err) {
    console.error("Checkout error:", err);
    alert("Error during checkout. Please try again.");
  }
}

  const total = items.reduce(
    (s, it) => s + it.qty * (it.product.price || 0),
    0
  );

  if (loading) return <p className={styles.loading}>Loading...</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Your Cart</h2>

      {items.length === 0 && (
        <p className={styles.emptyState}>Your cart is empty</p>
      )}

      {items.length > 0 && (
        <>
          <ul className={styles.cartList}>
            {items.map((it) => (
              <li key={it.product._id} className={styles.cartItem}>
                <span className={styles.itemDetails}>
                  {it.product.name} — ${it.product.price}
                </span>

                <div className={styles.qtyControls}>
                  <button
                    onClick={() => updateQty(it.product._id, -1)}
                    disabled={it.qty <= 1}
                  >
                    –
                  </button>
                  <span className={styles.qty}>{it.qty}</span>
                  <button onClick={() => updateQty(it.product._id, 1)}>+</button>
                </div>

                <button
                  onClick={() => remove(it.product._id)}
                  className={styles.removeButton}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <p className={styles.total}>Total: ${total.toFixed(2)}</p>
        </>
      )}

      {addresses.length > 0 ? (
        <div className={styles.addressSection}>
          <h3 className={styles.subtitle}>Select a delivery address</h3>
          {addresses.map((a) => (
            <label key={a._id} className={styles.addressLabel}>
              <input
                type="radio"
                name="address"
                value={a._id}
                checked={selectedAddress === a._id}
                onChange={() => setSelectedAddress(a._id)}
              />
              {`${a.street}, ${a.city}, ${a.state}, ${a.zip}, ${a.country}`}
            </label>
          ))}
        </div>
      ) : (
        <div className={styles.noAddressWarning}>
          <p>No address on file. Please add one before checkout.</p>
          <Link to="/address" className={styles.addAddressLink}>
            Add Address
          </Link>
        </div>
      )}

      <button
        onClick={checkout}
        disabled={!items.length || !selectedAddress}
        className={styles.checkoutButton}
      >
        Pay with Stripe
      </button>
    </div>
  );
}
