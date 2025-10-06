import { useMemo } from 'react'

type Props = {
  value: number
  onChange: (value: number) => void
  name?: string
}

export default function Rating({ value, onChange, name }: Props) {
  const stars = useMemo(() => [1, 2, 3, 4, 5], [])
  return (
    <div className="rating" role="radiogroup" aria-label={name || 'Puntuación'}>
      {stars.map((n) => (
        <button
          key={n}
          type="button"
          className={n <= value ? 'star active' : 'star'}
          onClick={() => onChange(n)}
          role="radio"
          aria-checked={n === value}
          aria-label={`${n} estrella${n > 1 ? 's' : ''}`}
        >
          {n <= value ? '★' : '☆'}
        </button>
      ))}
    </div>
  )
}

