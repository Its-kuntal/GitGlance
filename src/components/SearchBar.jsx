import { useEffect, useRef } from 'react'

export default function SearchBar({ value, onChange, onSubmit }) {
  const inputRef = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (e.key === '/') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <form onSubmit={(e)=>{e.preventDefault(); onSubmit?.()}} className="flex items-center gap-2">
      <input
        ref={inputRef}
        value={value}
        onChange={(e)=>onChange(e.target.value)}
        className="w-full md:w-96 px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
        placeholder="Search repositories, descriptions, README... (press / to focus)"
        aria-label="Search repositories"
      />
      <button className="px-3 py-2 rounded-xl bg-primary-600 text-white">Search</button>
    </form>
  )
}
