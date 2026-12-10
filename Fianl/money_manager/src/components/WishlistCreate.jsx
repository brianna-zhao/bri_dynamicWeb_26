import {useState} from 'react'
import {useDispatch} from 'react-redux'
import {createWishlistItem} from '../api'
import {wishlistItemAdded} from '../features/wishlistSlice'

const EMPTY = { name: '', price: '', category: '' }

const validate = (values) => {
  const errors = {}
  const price = Number(values.price)

  if (!values.name.trim()) {
    errors.name = 'Enter a name for this item.'
  }

  if (!Number.isFinite(price) || price < 0.01) {
    errors.price = 'Enter a price of at least $0.01.'
  } else if (Number(price.toFixed(2)) !== price) {
    errors.price = 'Enter a price with no more than two decimal places.'
  }

  if (!values.category) {
    errors.category = 'Choose a category.'
  }

  return errors
}

const WishlistCreate = () => {
  const dispatch = useDispatch()
  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const errors = validate(values)

  const showError = (field) => {
    return touched[field] ? errors[field] : undefined
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched({ ...touched, [name]: true })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setTouched({ name: true, price: true, category: true })
    setSubmitError('')

    if (Object.keys(errors).length > 0 || isSubmitting) {
      return
    }

    setIsSubmitting(true)

    try {
      const savedItem = await createWishlistItem({
        name: values.name.trim(),
        price: Number(values.price),
        category: values.category,
      })

      dispatch(wishlistItemAdded(savedItem))
      setValues(EMPTY)
      setTouched({})
    } catch {
      setSubmitError('Could not add this item. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="my-4 grid gap-3">
      <div>
        <label htmlFor="wishlist-name">Name</label>
        <input
          id="wishlist-name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={showError('name') ? true : undefined}
          aria-describedby={showError('name') ? 'wishlist-name-error' : undefined}
          className="block w-full rounded border border-gray-300 px-3 py-2"
        />
        {showError('name') && (
          <p id="wishlist-name-error" className="mt-1 text-sm text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="wishlist-price">Price ($)</label>
        <input
          id="wishlist-price"
          name="price"
          type="number"
          min="0.01"
          step="0.01"
          value={values.price}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={showError('price') ? true : undefined}
          aria-describedby={showError('price') ? 'wishlist-price-error' : undefined}
          className="block w-full rounded border border-gray-300 px-3 py-2"
        />
        {showError('price') && (
          <p id="wishlist-price-error" className="mt-1 text-sm text-red-700">
            {errors.price}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="wishlist-category">Category</label>
        <select
          id="wishlist-category"
          name="category"
          value={values.category}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={showError('category') ? true : undefined}
          aria-describedby={
            showError('category') ? 'wishlist-category-error' : undefined
          }
          className="block w-full rounded border border-gray-300 px-3 py-2"
        >
          <option value="">Choose a category</option>
          <option value="Food">Food</option>
          <option value="Shopping">Shopping</option>
          <option value="Transportation">Transportation</option>
          <option value="Entertainment">Entertainment</option>
        </select>
        {showError('category') && (
          <p id="wishlist-category-error" className="mt-1 text-sm text-red-700">
            {errors.category}
          </p>
        )}
      </div>

      {submitError && <p role="alert" className="text-red-700">{submitError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="justify-self-start rounded bg-blue-900 px-4 py-2 text-white"
      >
        {isSubmitting ? 'Adding…' : 'Add to Wishlist'}
      </button>
    </form>
  )
}

export default WishlistCreate