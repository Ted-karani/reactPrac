import './ProductCard.css'

function ProductCard(props) {
  const coffee = props.coffee
  const onEdit = props.onEdit
  const onDelete = props.onDelete

  const priceText = '$' + coffee.price

  let showButtons = false
  if (onEdit) {
    if (onDelete) {
      showButtons = true
    }
  }

  function handleEditClick() {
    onEdit(coffee)
  }

  function handleDeleteClick() {
    onDelete(coffee.id)
  }

  return (
    <article className="product-card">
      <h3 className="card-name">{coffee.name}</h3>
      <p className="card-desc">{coffee.description}</p>
      <p className="card-origin">Origin: {coffee.origin}</p>
      <p className="card-price">{priceText}</p>
      <p className="card-location">{coffee.location}</p>

      {showButtons ? (
        <div className="card-actions">
          <button type="button" className="edit-btn" onClick={handleEditClick}>
            Edit
          </button>
          <button
            type="button"
            className="delete-btn"
            onClick={handleDeleteClick}
          >
            Delete
          </button>
        </div>
      ) : null}
    </article>
  )
}

export default ProductCard
