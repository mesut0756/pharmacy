import { FaUser, FaBox, FaThList } from 'react-icons/fa'
import { MdDashboard } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'

const SideNavbar = ({ activeTab, setActiveTab }) => {
  const navigate = useNavigate()

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <MdDashboard /> },
    { id: 'users', label: 'Users', icon: <FaUser /> },
    { id: 'products', label: 'Products', icon: <FaBox /> },
    { id: 'categories', label: 'Categories', icon: <FaThList /> },
  ]

  const handleLogout = () => {
    localStorage.clear()
    navigate('/')
  }

  return (
    <aside className="w-64 bg-gray-900 text-white p-4 space-y-4">
      <div className="text-2xl font-bold mb-6">Admin Panel</div>
      <nav className="space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center w-full px-4 py-2 rounded 
              ${
                activeTab === item.id
                  ? 'bg-gray-700 font-semibold'
                  : 'hover:bg-gray-700'
              }`}
          >
            <span className="mr-2">{item.icon}</span>
            {item.label}
          </button>
        ))}
        <hr className="my-4 border-gray-700" />
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-4 cursor-pointer py-2 rounded hover:bg-red-600 text-red-400 hover:text-white"
        >
          Logout
        </button>
      </nav>
    </aside>
  )
}

export default SideNavbar
