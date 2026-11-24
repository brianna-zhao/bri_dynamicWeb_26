
import { useSelector, useDispatch } from 'react-redux'
import { selectTotalValue, selectVisibleCount, clearCollection } from '../store'


const ArtValue = () => {
  const count = useSelector(selectVisibleCount)
  const total = useSelector(selectTotalValue)

  const dispatch = useDispatch()

  function handleClearCollection() {
    const confirmed = window.confirm('Remove all pieces from the collection?')
    if (confirmed) {
      dispatch(clearCollection())
    }
}


  return (
    <section className="flex items-center justify-between bg-ink px-5 py-3 text-paper">
      <span className="text-xs font-black uppercase tracking-widest">
        Total value
      </span>
      <span className="text-lg font-black">
        {count} {count === 1 ? 'piece' : 'pieces'}, ${total.toLocaleString('en-US')}
      </span>

      <button type="button" onClick={handleClearCollection}               
      className="border-4 border-ink bg-flat-red px-3 py-1 text-xs font-black uppercase text-paper"
> Clear All
</button>
      
    </section>
  )
}

export default ArtValue

