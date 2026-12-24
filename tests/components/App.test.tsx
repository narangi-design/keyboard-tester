import { render, fireEvent } from '@testing-library/react'
import App from '../../src/App'

test('hides the mobile overlay once a physical key is pressed', () => {
  const { queryByRole, container } = render(<App />)
  expect(queryByRole('heading', { name: /desktop only/i })).toBeInTheDocument()
  expect(container.querySelector('.app')).not.toHaveClass('keyboard-detected')

  fireEvent.keyDown(window, { code: 'KeyA' })

  expect(queryByRole('heading', { name: /desktop only/i })).not.toBeInTheDocument()
  expect(container.querySelector('.app')).toHaveClass('keyboard-detected')
})
