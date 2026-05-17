import { createContext, useContext, useState, useEffect } from 'react'

const CoffeeContext = createContext()

export function CoffeeProvider({ children }) {
  const [coffeeList, setCoffeeList] = useState([])
  const [storeInfo, setStoreInfo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(function () {
    fetch('/db.json')
      .then(function (response) {
        return response.json()
      })
      .then(function (data) {
        setCoffeeList(data.coffee)
        setStoreInfo(data.store_info[0])
        setLoading(false)
        setError('')
      })
      .catch(function () {
        setError('Could not load db.json')
        setLoading(false)
      })
  }, [])

  function addCoffee(newCoffee) {
    let newId = 1
    if (coffeeList.length > 0) {
      newId = coffeeList[coffeeList.length - 1].id + 1
    }

    const coffeeToAdd = {
      id: newId,
      name: newCoffee.name,
      description: newCoffee.description,
      origin: newCoffee.origin,
      price: newCoffee.price,
      location: newCoffee.location,
    }

    const newList = []
    for (let i = 0; i < coffeeList.length; i++) {
      newList.push(coffeeList[i])
    }
    newList.push(coffeeToAdd)
    setCoffeeList(newList)
  }

  function updateCoffee(id, updates) {
    const updatedList = []
    for (let i = 0; i < coffeeList.length; i++) {
      if (coffeeList[i].id === id) {
        updatedList.push({
          id: id,
          name: updates.name,
          description: updates.description,
          origin: updates.origin,
          price: updates.price,
          location: updates.location,
        })
      } else {
        updatedList.push(coffeeList[i])
      }
    }
    setCoffeeList(updatedList)
  }

  function deleteCoffee(id) {
    const newList = []
    for (let i = 0; i < coffeeList.length; i++) {
      if (coffeeList[i].id !== id) {
        newList.push(coffeeList[i])
      }
    }
    setCoffeeList(newList)
  }

  return (
    <CoffeeContext.Provider
      value={{
        coffeeList: coffeeList,
        storeInfo: storeInfo,
        loading: loading,
        error: error,
        addCoffee: addCoffee,
        updateCoffee: updateCoffee,
        deleteCoffee: deleteCoffee,
      }}
    >
      {children}
    </CoffeeContext.Provider>
  )
}

export function useCoffee() {
  return useContext(CoffeeContext)
}
