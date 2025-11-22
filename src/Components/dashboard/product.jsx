// src/components/admin/ProductsManager.jsx
import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const ProductsManager = () => {
  const [products, setProducts] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [isCreating, setIsCreating] = useState(false)
  const [form, setForm] = useState({ name: '', category: '', price: '', quantity: '', available: false })

  const fetchProducts = async () => {
    const token = localStorage.getItem('token')
    try {
      const res = await axios.get('http://localhost:8090/api/products', {
        headers: { Authorization: `Bearer ${token}` },
      })
      setProducts(res.data)
    } catch (err) {
      console.error(err)
      toast.error('Failed to fetch products')
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return
    const token = localStorage.getItem('token')
    try {
      await axios.delete(`http://localhost:8090/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Product deleted successfully')
      fetchProducts()
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete product')
    }
  }

  const handleEdit = (product) => {
    setIsCreating(false)
    setEditingProduct(product.id)
    setForm(product)
  }

  const handleCancel = () => {
    setEditingProduct(null)
    setIsCreating(false)
    setForm({ name: '', category: '', price: '', quantity: '', available: false })
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    try {
      await axios.put(`http://localhost:8090/api/products/${editingProduct}`, form, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Product updated successfully')
      setEditingProduct(null)
      setForm({ name: '', category: '', price: '', quantity: '', available: false })
      fetchProducts()
    } catch (err) {
      console.error(err)
      toast.error('Failed to update product')
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    try {
      await axios.post('http://localhost:8090/api/products', form, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Product created successfully')
      setIsCreating(false)
      setForm({ name: '', category: '', price: '', quantity: '', available: false })
      fetchProducts()
    } catch (err) {
      console.error(err)
      toast.error('Failed to create product')
    }
  }

  return (
    <div className="p-4">
      <ToastContainer position="top-center" />
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Products</h2>
        <button
          onClick={() => {
            setEditingProduct(null)
            setIsCreating(true)
            setForm({ name: '', category: '', price: '', quantity: '', available: false })
          }}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow"
        >
          + Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-lg shadow-lg hover:shadow-xl transition">
            <div className="text-lg font-semibold">{product.name}</div>
            <div className="text-gray-700">Category: {product.category}</div>
            <div className="text-gray-700">Price: ${product.price}</div>
            <div className="text-gray-700">Quantity: {product.quantity}</div>
            <div className="text-gray-700">Available: {product.available ? 'Yes' : 'No'}</div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => handleEdit(product)} className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">Edit</button>
              <button onClick={() => handleDelete(product.id)} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {(editingProduct || isCreating) && (
        <form
          onSubmit={editingProduct ? handleUpdate : handleCreate}
          className="mt-8 max-w-xl bg-white p-6 rounded shadow space-y-4"
        >
          <h3 className="text-xl font-semibold">
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h3>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="available"
              checked={form.available}
              onChange={handleChange}
            />
            <span>Available</span>
          </label>
          <div className="flex gap-4">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded"
            >
              {editingProduct ? 'Update Product' : 'Create Product'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="w-full bg-gray-400 hover:bg-gray-500 text-white font-medium py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export default ProductsManager;
