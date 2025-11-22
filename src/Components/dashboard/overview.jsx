
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const DashboardOverview = () => {
  const [summary, setSummary] = useState({ products: 0, categories: 0 })

  useEffect(() => {
    const token = localStorage.getItem('token')
    const fetchSummary = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          axios.get('http://localhost:8090/api/products', { headers: { Authorization: `Bearer ${token}` } }),
          axios.get('http://localhost:8090/api/categories', { headers: { Authorization: `Bearer ${token}` } })
        ])

        setSummary({
          products: productsRes.data.length,
          categories: categoriesRes.data.length
        })
      } catch (err) {
        console.error('Error loading dashboard summary', err)
      }
    }

    fetchSummary()
  }, [])

  const data = {
    labels: ['Products', 'Categories'],
    datasets: [
      {
        label: 'Inventory Overview',
        data: [summary.products, summary.categories],
        backgroundColor: ['#3b82f6', '#10b981'],
        borderRadius: 6,
      },
    ],
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Dashboard Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Summary</h3>
          <p>Total Products: <strong>{summary.products}</strong></p>
          <p>Total Categories: <strong>{summary.categories}</strong></p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Inventory Graph</h3>
          <Bar data={data} />
        </div>
      </div>
    </div>
  )
}

export default DashboardOverview
