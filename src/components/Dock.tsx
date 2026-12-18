import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './Dock.css'

const dockLinks = [
  { label: 'About', to: '/about', external: false },
  { label: 'Projects', to: '/projects', external: false },
  { label: 'Contact', to: '/contact', external: false },
  { label: 'GitHub', to: 'https://github.com/Shantanu12-byte', external: true },
]

export default function Dock() {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('touchstart', handleOutside)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('touchstart', handleOutside)
    }
  }, [])

  return (
    <div ref={wrapperRef} className="dock-wrapper">
      <div
        className={`dock-panel-bridge ${
          open ? 'dock-panel-bridge--open' : 'dock-panel-bridge--closed'
        }`}
      >
        <div className="dock-panel">
          {dockLinks.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.to}
                target="_blank"
                rel="noopener"
                className="dock-link"
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="dock-link"
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            )
          )}
        </div>
      </div>

      <div className="dock-avatar-float">
        <button
          type="button"
          className="dock-avatar-btn"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <img
            src="/assets/avatar.png?v=2"
            alt="Shantanu avatar"
            className="dock-avatar-img"
          />
        </button>
      </div>
    </div>
  )
}
