import {useSelector} from 'react-redux'
import {selectCategories} from '../features/categorySelectors'

export default function CategoryOptions({ current }) {
  const categories = useSelector(selectCategories)

  return (
    <>
      {current && !categories.includes(current) && (
        <option value={current}>{current}</option>
      )}

      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </>
  )
}