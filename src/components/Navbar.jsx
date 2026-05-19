import { useNavigate } from 'react-router-dom'

export default function Navbar() {
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem('user') || '{}')

    const handleLogout = () => {
        localStorage.removeItem('user')
        navigate('/login')
    }

    return (
        <nav className="bg-indigo-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
            <div className="text-xl font-bold tracking-wide">✅ TodoApp</div>
            <div className="flex items-center gap-4">
                <span className="text-sm text-indigo-200">Hello, <strong>{user.name || 'User'}</strong></span>
                <button
                    onClick={handleLogout}
                    className="bg-white text-indigo-700 text-sm font-semibold px-4 py-1.5 rounded-lg hover:bg-indigo-50 transition"
                >
                    Logout
                </button>
            </div>
        </nav>
    )
}