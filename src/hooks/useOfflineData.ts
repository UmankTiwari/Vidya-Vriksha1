import { useState, useEffect } from 'react'

export function useOfflineData<T>(key: string, initialData: T) {
  const [data, setData] = useState<T>(() => {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : initialData
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(data))
  }, [key, data])

  const updateData = (newData: T | ((prev: T) => T)) => {
    setData(prev => {
      const updated = typeof newData === 'function' 
        ? (newData as (prev: T) => T)(prev) 
        : newData
      
      localStorage.setItem(key, JSON.stringify(updated))
      return updated
    })
  }

  const syncWithServer = async () => {
    // In a real app, this would sync with the backend
    console.log('Syncing data with server...')
  }

  return {
    data,
    setData: updateData,
    syncWithServer,
  }
}
