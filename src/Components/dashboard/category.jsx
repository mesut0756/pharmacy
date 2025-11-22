
// src/components/admin/CategoriesManager.jsx
import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const CategoriesManager = () => {
  const [categories, setCategories] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [isCreating, setIsCreating] = useState(false)
  const [form, setForm] = useState({ name: '', description: '' })

  const fetchCategories = async () => {
    const token = localStorage.getItem('token')
    try {
      const res = await axios.get('http://localhost:8090/api/categories', {
        headers: { Authorization: `Bearer ${token}` },
      })
      setCategories(res.data)
    } catch (err) {
      toast.error('Failed to fetch categories')
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleEdit = (category) => {
    setIsCreating(false)
    setEditingId(category.id)
    setForm({ name: category.name, description: category.description })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return
    const token = localStorage.getItem('token')
    try {
      await axios.delete(`http://localhost:8090/api/categories/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Category deleted')
      fetchCategories()
    } catch (err) {
      toast.error('Failed to delete category')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleCancel = () => {
    setEditingId(null)
    setIsCreating(false)
    setForm({ name: '', description: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('token')
    try {
      if (editingId) {
        await axios.put(`http://localhost:8090/api/categories/${editingId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        })
        toast.success('Category updated')
      } else {
        await axios.post('http://localhost:8090/api/categories', form, {
          headers: { Authorization: `Bearer ${token}` },
        })
        toast.success('Category created')
      }
      handleCancel()
      fetchCategories()
    } catch (err) {
      toast.error('Failed to save category')
    }
  }

  return (
    <div className="p-4">
      <ToastContainer position="top-center" />
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Categories</h2>
        <button
          onClick={() => {
            setEditingId(null)
            setIsCreating(true)
            setForm({ name: '', description: '' })
          }}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded cursor-pointer shadow"
        >
          + Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div key={category.id} className="bg-white p-4 rounded shadow">
            <div><strong>Name:</strong> {category.name}</div>
            <div><strong>Description:</strong> {category.description}</div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => handleEdit(category)} className="bg-yellow-500 cursor-pointer text-white px-3 py-1 rounded hover:bg-yellow-600">Edit</button>
              <button onClick={() => handleDelete(category.id)} className="bg-red-600 cursor-pointer  text-white px-3 py-1 rounded hover:bg-red-700">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {(isCreating || editingId) && (
        <form onSubmit={handleSubmit} className="mt-8 max-w-xl bg-white p-6 rounded shadow space-y-4">
          <h3 className="text-xl font-semibold">{editingId ? 'Edit Category' : 'Add New Category'}</h3>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Category Name"
            required
            className="w-full border p-2 rounded"
          />
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            rows="3"
            className="w-full border p-2 rounded"
          ></textarea>
          <div className="flex gap-4">
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded">
              {editingId ? 'Update Category' : 'Create Category'}
            </button>
            <button type="button" onClick={handleCancel} className="w-full bg-gray-400 hover:bg-gray-500 text-white py-2 rounded">
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export default CategoriesManager