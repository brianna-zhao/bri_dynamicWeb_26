import {useState} from 'react'
import {useDispatch,useSelector} from 'react-redux'
import WishlistEdit from './WishlistEdit'
import {deleteWishlistItem, updateWishlistItem} from '../api'
import {wishlistItemRemoved, wishlistItemUpdated,} from '../features/wishlistSlice'
import {selectRemainingCentsByCategory } from '../features/budgetsSlice'

const WishlistItem = (props) => {
  const {item} = props
  const dispatch = useDispatch()

  const [showEdit, setShowEdit] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')

  const handleDelete = async () => {
    setError('')
    setIsDeleting(true)
    try {
      await deleteWishlistItem(item.id)
      dispatch(wishlistItemRemoved(item.id))
    } catch {
      setError('Could not delete this item. Please try again.')
    } finally {
      setIsDeleting(false)
    }
  }

  const handleEditClick = () => {
    setError('')
    setShowEdit(true)
  }

  const handleCancel = () => {
    setError('')
    setShowEdit(false)
  }

  const handleSubmit = async (id, changes) => {
    if (!changes.name) {
      setError('Enter a name for this item.')
      return
    }

    setError('')
    setIsSaving(true)
    try {
      const updated = await updateWishlistItem({ ...item, ...changes, id })
      dispatch(wishlistItemUpdated(updated))
      setShowEdit(false)
    } catch {
      setError('Could not save your changes. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }



    const month = '2026-12'
    const { isLoading, error: budgetError } = useSelector((state) => state.budgets)

    const remainingCents = useSelector((state) =>
    selectRemainingCentsByCategory(state, month, item.category)
    )

    let budgetMessage = `Set a budget for ${item.category} to check.`
    if (isLoading) {
    budgetMessage = 'Loading budget…'
    } else if (budgetError) {
    budgetMessage = 'Could not load the budget.'
    } else if (remainingCents !== null) {
    const priceCents = Math.round(item.price * 100)
    const afterPurchaseCents = remainingCents - priceCents

    if (afterPurchaseCents >= 0) {
        budgetMessage = `Within budget · $${(afterPurchaseCents / 100).toFixed(2)} left after purchase`
    } else {
        budgetMessage = `Over budget by $${(-afterPurchaseCents / 100).toFixed(2)}`
    }
    }


  if (showEdit) {
    return (
      <li className="border-b border-gray-200">
        <WishlistEdit
          item={item}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSaving={isSaving}
          error={error}
        />
      </li>
    )
  }

  return (
    <li className="border-b border-gray-200 py-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p>{item.name} — ${item.price.toFixed(2)}</p>
          <p className="text-sm text-gray-500">{item.category}</p>
          <p className="mt-1 text-sm">{budgetMessage}</p>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleEditClick}
            disabled={isDeleting}
            className="text-blue-700"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="text-red-600"
          >
            {isDeleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>

      {error && <p role="alert" className="text-red-600">{error}</p>}
    </li>
  )
}

export default WishlistItem