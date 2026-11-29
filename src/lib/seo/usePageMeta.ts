import { useEffect } from 'react'
import { setMeta, type MetaInput } from './setMeta'

export function usePageMeta(input: MetaInput) {
  useEffect(() => {
    setMeta(input)
  }, [input.description, input.ogDescription, input.ogTitle, input.title])
}

