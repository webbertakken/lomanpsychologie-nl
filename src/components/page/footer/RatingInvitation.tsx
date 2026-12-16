import type { JSX } from 'react'
import { practice } from '../../../core/practice'
import { useCopy } from '../../../core/useLanguage'

/** Asks former clients for a rating on ZorgkaartNederland, without showing a score. */
const RatingInvitation = (): JSX.Element => {
  const copy = useCopy()
  return (
    <p className="mt-4 max-w-xs text-sm text-ink-soft">
      {copy.ratingQuestion}{' '}
      <a href={practice.ratings.writeUrl} className="link" rel="noopener noreferrer">
        {copy.ratingInvitation}
      </a>
      .
    </p>
  )
}

export default RatingInvitation
