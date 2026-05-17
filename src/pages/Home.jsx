import { useCoffee } from '../context/CoffeeContext'
import './Home.css'

function Home() {
  const coffeeData = useCoffee()
  const storeInfo = coffeeData.storeInfo
  const loading = coffeeData.loading
  const error = coffeeData.error

  if (loading) {
    return (
      <div className="home-page">
        <p className="status-msg">Loading...</p>
      </div>
    )
  }

  if (error !== '') {
    return (
      <div className="home-page">
        <p className="status-msg error-msg">{error}</p>
      </div>
    )
  }

  return (
    <div className="home-page">
      <h1 className="home-title">{storeInfo.name}</h1>
      <p className="home-subtitle">{storeInfo.description}</p>
      <p className="home-phone">Call us: {storeInfo.phone_number}</p>
    </div>
  )
}

export default Home
