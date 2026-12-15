import { useContext } from 'react'
import CTAContext from '../contexts/CTAContext'

export default function useCTA() {
  const context = useContext(CTAContext)

  if (!context) {
    throw new Error('useCTA must be used within a CTAProvider')
  }

  return context
}
