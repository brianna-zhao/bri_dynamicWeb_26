import {useSelector} from 'react-redux'
import WishlistItem from './WishlistItem'
import {selectWishlistItems,selectWishlistIsLoading,selectWishlistError,
} from '../features/wishlistSlice'

const WishlistList = ({ month }) => {
  const items = useSelector(selectWishlistItems)
  const isLoading = useSelector(selectWishlistIsLoading)
  const error = useSelector(selectWishlistError)

  if (isLoading) return <p>Loading wishlist…</p>
  if (error) return <p role="alert">{error}</p>
  if (items.length === 0) return <p>No wishlist items yet.</p>

    const renderedItems = items.map((item) => {
        return <WishlistItem key={item.id} item={item} month={month} />
  })

  return <ul>{renderedItems}</ul>

}

export default WishlistList