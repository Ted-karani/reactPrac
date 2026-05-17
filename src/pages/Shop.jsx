import { useState } from 'react'
import { useCoffee } from '../context/CoffeeContext'
import Sidebar from '../components/Sidebar'
import ProductCard from '../components/ProductCard'
import './Shop.css'

function Shop() {
  const coffeeData = useCoffee()
  const coffeeList = coffeeData.coffeeList
  const loading = coffeeData.loading
  const error = coffeeData.error

  const [searchText, setSearchText] = useState('')
  const [selectedLocations, setSelectedLocations] = useState([])

  let coffeesToShow = coffeeList

  if (searchText !== '') {
    const afterSearch = []
    for (let i = 0; i < coffeesToShow.length; i++) {
      const coffee = coffeesToShow[i]
      if (coffee.name.indexOf(searchText) !== -1) {
        afterSearch.push(coffee)
      }
    }
    coffeesToShow = afterSearch
  }

  if (selectedLocations.length > 0) {
    const afterLocation = []
    for (let i = 0; i < coffeesToShow.length; i++) {
      const coffee = coffeesToShow[i]
      let locationMatch = false
      for (let j = 0; j < selectedLocations.length; j++) {
        if (selectedLocations[j] === coffee.location) {
          locationMatch = true
        }
      }
      if (locationMatch) {
        afterLocation.push(coffee)
      }
    }
    coffeesToShow = afterLocation
  }

  if (loading) {
    return <p className="shop-status">Loading coffee...</p>
  }

  if (error) {
    return <p className="shop-status">Error: {error}</p>
  }

  let noCoffeeFound = false
  if (coffeesToShow.length === 0) {
    noCoffeeFound = true
  }

  return (
    <div className="shop-page">
      <Sidebar
        searchText={searchText}
        onSearchChange={setSearchText}
        selectedLocations={selectedLocations}
        onLocationChange={setSelectedLocations}
      />

      <section className="shop-main">
        {noCoffeeFound ? (
          <p className="no-results">No coffee found</p>
        ) : (
          <div className="product-grid">
            {coffeesToShow.map(function (coffee) {
              return <ProductCard key={coffee.id} coffee={coffee} />
            })}
          </div>
        )}
      </section>
    </div>
  )
}

export default Shop
