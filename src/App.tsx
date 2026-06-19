import { Routes, Route, NavLink } from 'react-router-dom'
import PlaygroundPage from './pages/PlaygroundPage'
import MatrixPage from './pages/MatrixPage'
import TokensPage from './pages/TokensPage'

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          'px-4 py-2 rounded-[3px] text-[13px] font-medium transition-colors',
          isActive
            ? 'bg-[#303442] text-white'
            : 'text-[#6d7680] hover:bg-[#dce5ed] hover:text-[#303442]',
        ].join(' ')
      }
    >
      {label}
    </NavLink>
  )
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f8fa]">
      {/* Header */}
      <header className="bg-white border-b border-[#e8eef3] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-[56px] flex items-center gap-6">
          <div className="flex items-center gap-3">
            {/* GoodData-flavoured logo mark */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect width="24" height="24" rx="4" fill="#303442" />
              <path d="M12 6a6 6 0 100 12A6 6 0 0012 6zm0 2a4 4 0 013.97 3.5H12V8zm0 0" fill="#fff" opacity=".15"/>
              <path d="M8.05 13H12v3.95A4.001 4.001 0 018.05 13z" fill="#FFD600"/>
              <path d="M12 8v5H8.05A4 4 0 0112 8z" fill="#fff"/>
            </svg>
            <span className="text-[15px] font-semibold text-[#303442]">GD Select</span>
            <span className="text-[11px] bg-[#f5f8fa] border border-[#dce5ed] rounded-full px-2 py-0.5 text-[#6d7680]">
              Playground
            </span>
          </div>

          <nav className="flex items-center gap-1 ml-4">
            <NavItem to="/" label="Interactive" />
            <NavItem to="/matrix" label="Variant matrix" />
            <NavItem to="/tokens" label="Design tokens" />
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <a
              href="https://www.figma.com/design/ChStH8yslUtWnN57hdv3wk/GD-Component-Library?node-id=7829-41797"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[12px] text-[#6d7680] hover:text-[#303442] transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M3.5 1h5v5L3.5 1zM1 8.5h5v-5L1 8.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Figma source
            </a>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<PlaygroundPage />} />
          <Route path="/matrix" element={<MatrixPage />} />
          <Route path="/tokens" element={<TokensPage />} />
        </Routes>
      </main>
    </div>
  )
}
