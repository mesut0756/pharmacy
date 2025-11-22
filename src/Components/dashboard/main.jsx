import React, { useState } from 'react'
import SideNavbar from './sidebar'
import UsersManager from './user'
import ProductsManager from './product'
import CategoriesManager from './category'
import DashboardOverview from './overview'
const AdminDashboardLayout = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderComponent = () => {
    switch (activeTab) {
      case 'users':
        return <UsersManager />
      case 'products':
        return <ProductsManager />
      case 'categories':
        return <CategoriesManager />
      default:
        return <DashboardOverview/>
    }
  }

  return (
    <div className="flex min-h-screen">
      <SideNavbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 bg-gray-100 p-6 overflow-auto">
        {renderComponent()}
      </main>
    </div>
  )
}

export default AdminDashboardLayout