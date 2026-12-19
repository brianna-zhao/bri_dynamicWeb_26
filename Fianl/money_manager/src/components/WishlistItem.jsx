import {useState} from 'react'
import {useDispatch,useSelector} from 'react-redux'
import WishlistEdit from './WishlistEdit'
import {deleteWishlistItem, updateWishlistItem} from '../api'
import {wishlistItemRemoved, wishlistItemUpdated,} from '../features/wishlistSlice'
import {selectRemainingCentsByCategory } from '../features/budgetsSlice'

const WishlistItem = (props) => {
  const {item, month} = props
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

    const { isLoading, error: budgetError } = useSelector((state) => state.budgets)

    const remainingCents = useSelector((state) =>
    selectRemainingCentsByCategory(state, month, item.category)
    )

//     // if (afterPurchaseCents >= 0) {
//     //     budgetMessage = `Within budget · $${(afterPurchaseCents / 100).toFixed(2)} left after purchase`
//     // } else {
//     //     budgetMessage = `Over budget by $${(-afterPurchaseCents / 100).toFixed(2)}`
//     // }
//     // }
        let budgetMessage = `Set a budget for ${item.category} to check.`
        let budgetStatusClass = 'wishlist-status'

        if (isLoading) {
        budgetMessage = 'Loading budget…'
        } else if (budgetError) {
        budgetMessage = 'Could not load the budget.'
        } else if (remainingCents !== null) {
        const priceCents = Math.round(item.price * 100)
        const afterPurchaseCents = remainingCents - priceCents

        if (afterPurchaseCents >= 0) {
            budgetStatusClass = 'wishlist-status wishlist-status--within'
            budgetMessage = `Within budget · $${(afterPurchaseCents / 100).toFixed(2)} left after purchase`
        } else {
            budgetStatusClass = 'wishlist-status wishlist-status--over'
            budgetMessage = `Over budget by $${(-afterPurchaseCents / 100).toFixed(2)}`
        }
        }


  if (showEdit) {
    return (
      <li className="wishlist-card mb-2 rounded-xl border">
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
  <li className="wishlist-card mb-2 rounded-xl border py-3 pl-3 pr-2">
    <div className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <p>{item.name} — ${item.price.toFixed(2)}</p>
        <p className="text-sm text-gray-500">{item.category}</p>
        <p className={budgetStatusClass}>{budgetMessage}</p>
      </div>

      <div className="flex flex-col items-end gap-2 justify-self-end sm:flex-row">
        <button
          type="button"
          onClick={handleEditClick}
          disabled={isDeleting}
          className="money-action money-action--edit"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          className="money-action money-action--delete"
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