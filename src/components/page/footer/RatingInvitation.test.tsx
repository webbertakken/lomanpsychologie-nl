import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import RatingInvitation from './RatingInvitation'

describe('RatingInvitation', () => {
  it('invites former clients to rate the practice on ZorgkaartNederland', () => {
    render(<RatingInvitation />)

    const invitation = screen.getByRole('link', {
      name: 'Deel uw ervaring anoniem op ZorgkaartNederland',
    })

    expect(invitation).toHaveAttribute(
      'href',
      'https://www.zorgkaartnederland.nl/zorginstelling/ggz-loman-psychologiepraktijk-wierden-10092311/waardeer',
    )
    expect(invitation.closest('p')).toHaveTextContent(
      'In behandeling geweest? Deel uw ervaring anoniem op ZorgkaartNederland.',
    )
  })
})
