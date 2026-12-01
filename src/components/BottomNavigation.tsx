
import {
  Home,
  Search,
  Plus,
  Bell,
  UserRound,
} from 'lucide-react'

function BottomNavigation() {
  return (
    <nav className="bottom-navigation">

      <a href="#" className="bottom-nav-item active">
        <Home size={25} />
        <span>Home</span>
      </a>

      <a href="#" className="bottom-nav-item">
        <Search size={25} />
        <span>Search</span>
      </a>

      <button className="share-nav-button">
        <Plus size={28} />
      </button>

      <a href="#" className="bottom-nav-item">
        <Bell size={25} />
        <span>Activity</span>
      </a>

      <a href="#" className="bottom-nav-item">
        <UserRound size={25} />
        <span>Profile</span>
      </a>

    </nav>
  )
}

export default BottomNavigation
