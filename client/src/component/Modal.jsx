import React, { useEffect, useState } from 'react'
import { createUser } from '../lib/Apis'

const Modal = ({ isOpen = false, onClose = () => { }, setIsLogin }) => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        if (!isOpen) {
            setName('')
            setEmail('')
            setError('')
        }

        const handleKey = (e) => {
            if (e.key === 'Escape') onClose()
        }

        if (isOpen) window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    }, [isOpen, onClose])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!name.trim() || !email.trim()) {
            setError('Please provide both name and email.')
            return
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address.')
            return
        }
        setError('')
        createUser({ username: name.trim(), email: email.trim() }, setIsLogin, onClose)
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg mx-4"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 id="modal-title" className="text-lg font-semibold mb-4">Enter your details</h2>
                <form onSubmit={handleSubmit}>
                    <label className="block mb-3">
                        <span className="text-sm font-medium">Name</span>
                        <input
                            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            autoFocus
                        />
                    </label>

                    <label className="block mb-3">
                        <span className="text-sm font-medium">Email</span>
                        <input
                            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                        />
                    </label>

                    {error && <div className="text-red-500 mb-3">{error}</div>}

                    <div className="flex justify-end gap-3 mt-2">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">
                            Cancel
                        </button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Modal