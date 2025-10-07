import { useEffect, useState } from "react";
import api from "../api/axios";
import styles from "./Adress.module.css";

export default function ManageAddresses({ userId }) {
  const [form, setForm] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });
  const [addresses, setAddresses] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchAddresses() {
      const res = await api.get("/address", { params: { userId } });
      setAddresses(res.data);
    }
    fetchAddresses();
  }, [userId]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await api.post("/address", { ...form, userId });
      setMessage("Address added!");
      setAddresses((prev) => [...prev, res.data.address]);
      setForm({ street: "", city: "", state: "", zip: "", country: "" });
    } catch (err) {
      setMessage(
        err.response?.data?.message || err.message || "Error adding address"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Manage My Addresses</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        {Object.keys(form).map((key) => (
          <div key={key} className={styles.formGroup}>
            <label className={styles.label}>
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </label>
            <input
              type="text"
              name={key}
              value={form[key]}
              onChange={handleChange}
              required
              className={styles.input}
            />
          </div>
        ))}
        <button type="submit" disabled={loading} className={styles.button}>
          {loading ? "Saving…" : "Add Address"}
        </button>
      </form>

      {message && (
        <div
          className={`${styles.message} ${
            message.includes("Error")
              ? styles.messageError
              : styles.messageSuccess
          }`}
        >
          {message}
        </div>
      )}

      <h3 className={styles.subtitle}>My Addresses</h3>
      {addresses.length === 0 ? (
        <p className={styles.emptyState}>No addresses yet.</p>
      ) : (
        <ul className={styles.addressList}>
          {addresses.map((a) => (
            <li key={a._id} className={styles.addressItem}>
              <span className={styles.addressStreet}>{a.street}</span>, {a.city},{" "}
              {a.state}, {a.zip}, {a.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}