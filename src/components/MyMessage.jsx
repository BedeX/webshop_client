import { useEffect } from 'react'

export const MyMessage = ({ message, error, setMessage }) => {

  useEffect(() => {
    if (!message) return

    const timer = setTimeout(() => {
      setMessage('')
    }, 3000)

    //fontos a tiszto fuggveny
    return () => clearTimeout(timer)
  }, [message])

  if (!message) return null

  return (
    <p className={`mt-3 text-sm ${error ? 'text-error' : 'text-success'}`}>
      {message}
    </p>
  )
}