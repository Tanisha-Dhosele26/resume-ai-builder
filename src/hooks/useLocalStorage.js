import { useState, useEffect } from 'react'

/**
 * useLocalStorage
 * A generic hook that keeps a state value in sync with localStorage.
 * The ResumeContext handles its own persistence directly, but this hook
 * is available for any component that needs isolated localStorage state.
 *
 * @param {string} key        - localStorage key
 * @param {*}      initialValue - default value if key is not found
 * @returns [value, setValue]
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      return item !== null ? JSON.parse(item) : initialValue
    } catch (err) {
      console.warn(`useLocalStorage: error reading key "${key}"`, err)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      console.warn(`useLocalStorage: error writing key "${key}"`, err)
    }
  }, [key, value])

  // Support functional updater pattern: setValue(prev => newVal)
  const setStoredValue = (updater) => {
    setValue((prev) =>
      typeof updater === 'function' ? updater(prev) : updater
    )
  }

  return [value, setStoredValue]
}

export default useLocalStorage
