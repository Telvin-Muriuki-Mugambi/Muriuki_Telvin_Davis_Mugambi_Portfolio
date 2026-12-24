import { useEffect, useState } from 'react'
import { apiRequest } from '../api/client'

export default function useApiResource(path) {
  const [resource, setResource] = useState({
    path: null,
    data: null,
    error: null,
    loading: false,
  })

  useEffect(() => {
    if (!path) {
      return undefined
    }

    let active = true

    apiRequest(path)
      .then((data) => {
        if (active) {
          setResource({ path, data, error: null, loading: false })
        }
      })
      .catch((error) => {
        if (active) {
          setResource({ path, data: null, error, loading: false })
        }
      })

    return () => {
      active = false
    }
  }, [path])

  if (resource.path !== path) {
    return { data: null, error: null, loading: Boolean(path) }
  }

  return resource
}
