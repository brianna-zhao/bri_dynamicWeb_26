
// The sort order is local state because needs to remember whether user choice price sorting.
// The sorted array not remembered in state because it only sort when visible and sortbyPrice and re-render with each new action. is constatly chaning

import { useSelector, useDispatch } from "react-redux"
import {removeArt, selectVisibleArt} from '../store'

import { useState } from 'react'



const ArtList = () => {
    const dispatch = useDispatch()
    const data = useSelector((state)=>state.art.data)
    const [sortByPrice, setSortByPrice] = useState(false)


    const visible = useSelector(selectVisibleArt)

    const displayedArt = sortByPrice
    ? [...visible].sort((a, b) => b.price - a.price)
    : visible

  if (visible.length === 0) {
    return (
      <section className="border-b-4 border-ink p-5">
        <p className="text-sm">Nothing to show yet.</p>
      </section>
    )
  }
      


  return (
  <>
    <button
      type="button"
      aria-pressed={sortByPrice}
      onClick={() => setSortByPrice((previous) => !previous)}
                    className="border-4 border-ink bg-flat-red px-3 py-1 text-xs font-black uppercase text-paper"

    >
      Price: high to low
    </button>

    <ul className="border-b-4 border-ink">
      {displayedArt.map((art) => {
        return (
          <li
            key={art.id}
            className="flex items-center justify-between gap-3 border-b-4 border-ink px-5 py-3 last:border-b-0"
          >
            <p className="text-sm font-black uppercase">
              {art.name}{' '}
              <span className="font-normal">${art.price}</span>
            </p>
            <button
              type="button"
              onClick={() => dispatch(removeArt(art.id))}
              className="border-4 border-ink bg-flat-red px-3 py-1 text-xs font-black uppercase text-paper"
            >
              Delete
            </button>
          </li>
        )
      })}
    </ul>
  </>
)
}

export default ArtList