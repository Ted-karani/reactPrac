import './Sidebar.css'

function Sidebar(props) {
  const searchText = props.searchText
  const onSearchChange = props.onSearchChange
  const selectedLocations = props.selectedLocations
  const onLocationChange = props.onLocationChange

  function locationIsChecked(loc) {
    for (let i = 0; i < selectedLocations.length; i++) {
      if (selectedLocations[i] === loc) {
        return true
      }
    }
    return false
  }

  function handleCheckbox(location) {
    let alreadySelected = false
    for (let i = 0; i < selectedLocations.length; i++) {
      if (selectedLocations[i] === location) {
        alreadySelected = true
      }
    }

    if (alreadySelected) {
      const newList = []
      for (let i = 0; i < selectedLocations.length; i++) {
        if (selectedLocations[i] !== location) {
          newList.push(selectedLocations[i])
        }
      }
      onLocationChange(newList)
    } else {
      const newList = []
      for (let i = 0; i < selectedLocations.length; i++) {
        newList.push(selectedLocations[i])
      }
      newList.push(location)
      onLocationChange(newList)
    }
  }

  function handleSearchChange(e) {
    onSearchChange(e.target.value)
  }

  return (
    <aside className="sidebar">
      <input
        type="text"
        className="search-input"
        placeholder="Search"
        value={searchText}
        onChange={handleSearchChange}
      />

      <div className="filter-section">
        <p className="filter-title">Filter by location</p>

        <label className="filter-label">
          <input
            type="checkbox"
            checked={locationIsChecked('Location 1')}
            onChange={function () {
              handleCheckbox('Location 1')
            }}
          />
          Location 1
        </label>

        <label className="filter-label">
          <input
            type="checkbox"
            checked={locationIsChecked('Location 2')}
            onChange={function () {
              handleCheckbox('Location 2')
            }}
          />
          Location 2
        </label>

        <label className="filter-label">
          <input
            type="checkbox"
            checked={locationIsChecked('Location 3')}
            onChange={function () {
              handleCheckbox('Location 3')
            }}
          />
          Location 3
        </label>

        <label className="filter-label">
          <input
            type="checkbox"
            checked={locationIsChecked('Location 4')}
            onChange={function () {
              handleCheckbox('Location 4')
            }}
          />
          Location 4
        </label>
      </div>
    </aside>
  )
}

export default Sidebar
