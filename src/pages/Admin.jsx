import { useState } from 'react'
import { useCoffee } from '../context/CoffeeContext'
import CoffeeForm from '../components/CoffeeForm'
import ProductCard from '../components/ProductCard'
import './Admin.css'

function Admin() {
  const coffeeData = useCoffee()
  const coffeeList = coffeeData.coffeeList
  const loading = coffeeData.loading
  const error = coffeeData.error
  const addCoffee = coffeeData.addCoffee
  const updateCoffee = coffeeData.updateCoffee
  const deleteCoffee = coffeeData.deleteCoffee

  const [editingCoffee, setEditingCoffee] = useState(null)

  function handleFormSubmit(coffeeData, editId) {
    if (editId) {
      updateCoffee(editId, coffeeData)
    } else {
      addCoffee(coffeeData)
    }
    setEditingCoffee(null)
  }

  function handleDelete(id) {
    const ok = window.confirm('Delete this coffee?')
    if (ok) {
      deleteCoffee(id)
      if (editingCoffee) {
        if (editingCoffee.id === id) {
          setEditingCoffee(null)
        }
      }
    }
  }

  function handleCancelEdit() {
    setEditingCoffee(null)
  }

  if (loading) {
    return <p className="admin-status">Loading...</p>
  }

  if (error) {
    return <p className="admin-status">Error: {error}</p>
  }

  return (
    <div className="admin-page">
      <CoffeeForm
        onSubmit={handleFormSubmit}
        editingCoffee={editingCoffee}
        onCancelEdit={handleCancelEdit}
      />

      <section className="admin-list">
        <h2 className="admin-list-title">Manage Products</h2>
        <div className="admin-grid">
          {coffeeList.map(function (coffee) {
            return (
              <ProductCard
                key={coffee.id}
                coffee={coffee}
                onEdit={setEditingCoffee}
                onDelete={handleDelete}
              />
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Admin
