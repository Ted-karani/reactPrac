import { useState, useEffect } from 'react'
import './CoffeeForm.css'

function CoffeeForm(props) {
  const onSubmit = props.onSubmit
  const editingCoffee = props.editingCoffee
  const onCancelEdit = props.onCancelEdit

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [origin, setOrigin] = useState('')
  const [price, setPrice] = useState('')
  const [location, setLocation] = useState('Location 1')
  const [originError, setOriginError] = useState('')
  const [submitMessage, setSubmitMessage] = useState('')

  useEffect(
    function () {
      if (editingCoffee) {
        setName(editingCoffee.name)
        setDescription(editingCoffee.description)
        setOrigin(editingCoffee.origin)
        setPrice(editingCoffee.price)
        if (editingCoffee.location) {
          setLocation(editingCoffee.location)
        } else {
          setLocation('Location 1')
        }
      } else {
        setName('')
        setDescription('')
        setOrigin('')
        setPrice('')
        setLocation('Location 1')
      }
      setOriginError('')
      setSubmitMessage('')
    },
    [editingCoffee]
  )

  function handleSubmit(e) {
    e.preventDefault()

    if (origin === '') {
      setOriginError('Origin is required.')
      return
    }

    const coffeeData = {
      name: name,
      description: description,
      origin: origin,
      price: price,
      location: location,
    }

    let editId = null
    if (editingCoffee) {
      editId = editingCoffee.id
    }

    onSubmit(coffeeData, editId)

    setName('')
    setDescription('')
    setOrigin('')
    setPrice('')
    setLocation('Location 1')
    setSubmitMessage('Saved!')

    if (onCancelEdit) {
      onCancelEdit()
    }
  }

  let formTitle = 'Add New Coffee'
  if (editingCoffee) {
    formTitle = 'Edit Coffee'
  }

  let buttonText = 'Submit'
  if (editingCoffee) {
    buttonText = 'Update'
  }

  let showCancelButton = false
  if (editingCoffee) {
    showCancelButton = true
  }

  let showSubmitMessage = false
  if (submitMessage !== '') {
    showSubmitMessage = true
  }

  let originGroupClass = 'form-group'
  if (originError !== '') {
    originGroupClass = 'form-group has-error'
  }

  return (
    <form className="coffee-form" onSubmit={handleSubmit}>
      <h2 className="form-title">{formTitle}</h2>

      <div className="form-group">
        <label>Coffee Name</label>
        <input
          type="text"
          placeholder="Type here"
          value={name}
          onChange={function (e) {
            setName(e.target.value)
          }}
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          placeholder="Type here"
          value={description}
          onChange={function (e) {
            setDescription(e.target.value)
          }}
        />
      </div>

      <div className={originGroupClass}>
        <label>Origin</label>
        <input
          type="text"
          placeholder="Type here"
          value={origin}
          onChange={function (e) {
            setOrigin(e.target.value)
          }}
        />
        {originError !== '' ? (
          <span className="error-text">{originError}</span>
        ) : null}
      </div>

      <div className="form-group">
        <label>Price</label>
        <input
          type="number"
          placeholder="0.00"
          value={price}
          onChange={function (e) {
            setPrice(e.target.value)
          }}
        />
      </div>

      <div className="form-group">
        <label>Location</label>
        <select
          value={location}
          onChange={function (e) {
            setLocation(e.target.value)
          }}
        >
          <option value="Location 1">Location 1</option>
          <option value="Location 2">Location 2</option>
          <option value="Location 3">Location 3</option>
          <option value="Location 4">Location 4</option>
        </select>
      </div>

      {showSubmitMessage ? (
        <p className="submit-message">{submitMessage}</p>
      ) : null}

      <div className="form-buttons">
        <button type="submit" className="submit-btn">
          {buttonText}
        </button>
        {showCancelButton ? (
          <button type="button" className="cancel-btn" onClick={onCancelEdit}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  )
}

export default CoffeeForm
