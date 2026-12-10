import { useState } from 'react'

const WishlistEdit = (props) => {
  const { item, onSubmit, onCancel, isSaving, error } = props

  const [name, setName] = useState(item.name)
  const [price, setPrice] = useState(String(item.price))
  const [category, setCategory] = useState(item.category)

  const handleSubmit = (event) => {
    event.preventDefault()

    onSubmit(item.id, {
      name: name.trim(),
      price: Number(price),
      category,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 py-3">
      <label>
        Name
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="block w-full rounded border px-3 py-2"
          required
        />
      </label>

      <label>
        Price ($)
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          className="block w-full rounded border px-3 py-2"
          required
        />
      </label>

      <label>
        Category
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="block w-full rounded border px-3 py-2"
          required
        >
          <option value="Food">Food</option>
          <option value="Shopping">Shopping</option>
          <option value="Transportation">Transportation</option>
          <option value="Entertainment">Entertainment</option>
        </select>
      </label>

      {error && <p role="alert" className="text-red-600">{error}</p>}

      <div className="flex gap-3">
        <button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onCancel} disabled={isSaving}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default WishlistEdit