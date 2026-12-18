import { useId, type ChangeEvent } from 'react'
import styles from './SearchInput.module.css'

interface SearchInputProps {
  readonly value: string
  readonly onChange: (value: string) => void
  readonly placeholder: string
  readonly label: string
}

export function SearchInput({ value, onChange, placeholder, label }: SearchInputProps) {
  const id = useId()
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)

  return (
    <>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <input
        id={id}
        type="search"
        className={styles.input}
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        autoComplete="off"
      />
    </>
  )
}
