import {PRINTS} from '../data/prints'

const SWATCH = {
  red: 'bg-flat-red',
  blue: 'bg-flat-blue',
  yellow: 'bg-flat-yellow',
}

const Catalog = () => {
  return (
    <section>
      <ul className="grid grid-cols-2">
        {PRINTS.map((print) => {
          return (
            <li key={print.id} className="border-b-4 border-r-4 border-ink">
              <div className={`h-28 ${SWATCH[print.colour]}`} />

              <div className="flex items-center justify-between gap-2 px-3 py-3">
                <div>
                  <p className="text-sm font-black uppercase">{print.title}</p>
                  <p className="text-xs">${print.price}</p>
                </div>

                {/* wired up to nothing yet */}
                <button className="border-4 border-ink bg-flat-yellow px-3 py-1 text-xs font-black uppercase">
                  Add
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Catalog