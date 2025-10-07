import React, { useEffect, useState } from "react";
import api from "../api/axios";
import styles from "./AdminPanel.module.css";

export default function AdminPanel() {
  const [categories, setCategories] = useState([]);
  const [catName, setCatName] = useState("");
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [productData, setProductData] = useState({
    name: "",
    price: 0,
    description: "",
    categoryId: "",
    subcategory: "",
    stock: 0,
  });
  const [image, setImage] = useState(null);

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");


    async function loadCategories() {
    const res = await api.get("/products/meta/categories/all"); 
    setCategories(res.data);
  }
  useEffect(() => {
    loadCategories()
  }, []);


  async function loadProducts() {
    const res = await api.get("/products"); 
    setProducts(res.data);
  }

  useEffect(() => {
    loadProducts();
  }, []);


  async function loadUsers(query = "") {
    const res = await api.get(`/admin/users?search=${query}`);
    setUsers(res.data);
  }

  useEffect(() => {
    loadUsers();
  }, []);


  async function addCategory(e) {
    e.preventDefault();
    await api.post("/admin/categories", { name: catName });
    setCatName("");
    alert("Category added");
  }


  async function deleteCategory(id) {
    if (!window.confirm("Delete this category?")) return;
    await api.delete(`/admin/categories/${id}`);
    setCategories(categories.filter((c) => c._id !== id));
  }


  async function handleProductSubmit(e) {
    e.preventDefault();
    const fd = new FormData();
    fd.append("name", productData.name);
    fd.append("description", productData.description);
    fd.append("price", productData.price);
    fd.append("categoryId", productData.categoryId);
    fd.append("subcategory", productData.subcategory);
    fd.append("stock", productData.stock);
    if (image) fd.append("image", image);

    if (editingId) {

      await api.put(`/admin/products/${editingId}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Product updated");
      setEditingId(null);
    } else {

      await api.post("/admin/products", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Product added");
    }

    setProductData({
      name: "",
      price: 0,
      description: "",
      categoryId: "",
      subcategory: "",
      stock: 0,
    });
    setImage(null);
    loadProducts();
  }

  async function deleteProduct(id) {
    if (!window.confirm("Delete this product?")) return;
    await api.delete(`/admin/products/${id}`);
    alert("Product deleted");
    setProducts(products.filter((p) => p._id !== id));
  }

  function editProduct(p) {
    setProductData({
      name: p.name,
      price: p.price,
      description: p.description,
      categoryId: p.category?._id || "",
      subcategory: p.subcategory,
      stock: p.stock,
    });
    setEditingId(p._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSearch(e) {
    const val = e.target.value;
    setSearch(val);
    loadUsers(val);
  }

  async function deleteUser(id) {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    await api.delete(`/admin/users/${id}`);
    setUsers(users.filter((u) => u._id !== id));
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Admin Panel</h2>

      <section className={styles.section}>
        <h3 className={styles.subtitle}>Manage Categories</h3>
        <form onSubmit={addCategory} className={styles.form}>
          <input
            className={styles.input}
            value={catName}
            onChange={(e) => setCatName(e.target.value)}
            placeholder="New category name"
          />
          <button className={styles.button}>Add Category</button>
        </form>

        <ul className={styles.list}>
          {categories.map((c) => (
            <li key={c._id} className={styles.listItem}>
              {c.name}
              <button
                onClick={() => deleteCategory(c._id)}
                className={styles.deleteBtn}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>

      <hr className={styles.divider} />

      <section className={styles.section}>
        <h3 className={styles.subtitle}>
          {editingId ? "Edit Product" : "Add Product"}
        </h3>
        <form onSubmit={handleProductSubmit} className={styles.form}>
          <input
            className={styles.input}
            value={productData.name}
            onChange={(e) =>
              setProductData({ ...productData, name: e.target.value })
            }
            placeholder="Product name"
          />
          <input
            className={styles.input}
            value={productData.price}
            type="number"
            onChange={(e) =>
              setProductData({ ...productData, price: e.target.value })
            }
            placeholder="Price"
          />
          <textarea
            className={styles.textarea}
            value={productData.description}
            onChange={(e) =>
              setProductData({ ...productData, description: e.target.value })
            }
            placeholder="Product description"
          />
          <select
            className={styles.select}
            value={productData.categoryId}
            onChange={(e) =>
              setProductData({ ...productData, categoryId: e.target.value })
            }
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            className={styles.input}
            value={productData.subcategory}
            onChange={(e) =>
              setProductData({ ...productData, subcategory: e.target.value })
            }
            placeholder="Subcategory"
          />
          <input
            className={styles.input}
            type="number"
            value={productData.stock}
            onChange={(e) =>
              setProductData({ ...productData, stock: e.target.value })
            }
            placeholder="Stock quantity"
          />
          <input
            className={styles.input}
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
          />
          <button className={styles.button}>
            {editingId ? "Update Product" : "Add Product"}
          </button>
        </form>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>${p.price}</td>
                <td>{p.stock}</td>
                <td>{p.category?.name || "—"}</td>
                <td>
                  <button
                    onClick={() => editProduct(p)}
                    className={styles.editBtn}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteProduct(p._id)}
                    className={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <hr className={styles.divider} />

      <section className={styles.section}>
        <h3 className={styles.subtitle}>Manage Users</h3>
        <input
          className={styles.input}
          value={search}
          onChange={handleSearch}
          placeholder="Search users by name, email or username"
        />
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>

              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>

                <td>
                  <button
                    onClick={() => deleteUser(u._id)}
                    className={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
