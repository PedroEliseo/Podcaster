import type { ComponentPropsWithoutRef, ElementType } from 'react'
import styles from './Card.module.css'

type CardProps<T extends ElementType> = {
  readonly as?: T
} & ComponentPropsWithoutRef<T>

/** Superficie base reutilizada por tarjetas, barra lateral y paneles. */
export function Card<T extends ElementType = 'div'>({ as, className, ...props }: CardProps<T>) {
  const Component: ElementType = as ?? 'div'
  const classes = className ? `${styles.card} ${className}` : styles.card
  return <Component className={classes} {...props} />
}
