import React from 'react'
import { Link } from 'react-router-dom'
import { LogOut, Settings, User } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'

const Navbar = () => {
  const { authUser, logout } = useAuthStore()

  return (
    <header className="navbar bg-base-100 shadow-sm px-4">
      <div className="navbar-start">
        <Link to="/" className="font-bold text-lg tracking-wide">
          Chat
        </Link>
      </div>
      <div className="navbar-end flex items-center gap-2">
        <Link to="/settings" className="btn btn-ghost">
          <Settings className="size-4" />
          Settings
        </Link>
        {authUser ? (
          <>
            <Link to="/profile" className="btn btn-ghost">
              <User className="size-4" />
              Profile
            </Link>
            <button type="button" onClick={logout} className="btn btn-ghost">
              <LogOut className="size-4" />
              Logout
            </button>
          </>
        ) : null}
      </div>
    </header>
  )
}

export default Navbar
