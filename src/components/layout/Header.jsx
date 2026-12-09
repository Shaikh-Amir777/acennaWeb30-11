import { useState, useCallback, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight, Menu, X, Landmark, Phone, Calendar, Database, Layers, MapPin, Triangle, Target, Users } from 'lucide-react';
import { NAV_ITEMS } from '../../data/siteData';

const iconMap = { Landmark, Phone, Calendar, Database, Layers, MapPin, Triangle, Target, Users };

function AcennaLogo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="Acenna Technology Solutions - Home">
      {/* Acenna Triangular Brand Mark */}
      <svg width="30" height="30" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="32,6 58,54 6,54" fill="white" />
        <polygon points="32,21 47,48 17,48" fill="#102B78" />
        <polygon points="32,29 41,45 23,45" fill="#1760F5" />
      </svg>
      <div className="flex items-center gap-1.5">
        <span className="text-white font-bold text-xl tracking-tight leading-none">Acenna</span>
        <span className="w-2 h-2 rounded-full bg-[#1760F5] mt-0.5 shrink-0" aria-hidden="true"></span>
      </div>
    </Link>
  );
}

function DropdownMenuList({ items, activePath, onClose }) {
  return (
    <div className="space-y-1">
      {items.map((item) => {
        const Icon = iconMap[item.icon];
        const isItemActive = activePath === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            role="menuitem"
            onClick={onClose}
            className={`relative w-full flex items-center gap-3.5 pl-4 pr-5 py-2.5 rounded-xl transition-all duration-200 group focus:outline-none overflow-hidden ${
              isItemActive
                ? 'bg-[#F3F6FA] shadow-[inset_0_0_0_1px_rgba(16,43,120,0.06)]'
                : 'hover:bg-[#F3F6FA] focus:bg-[#F3F6FA] hover:shadow-[inset_0_0_0_1px_rgba(16,43,120,0.05)]'
            }`}
          >
            {/* Sleek Small Left Highlight Key Fitted Flush to Box */}
            <span
              className={`absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full transition-all duration-200 ${
                isItemActive
                  ? 'opacity-100 scale-y-100'
                  : 'opacity-0 scale-y-50 group-hover:opacity-100 group-hover:scale-y-100 group-focus:opacity-100 group-focus:scale-y-100'
              }`}
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            ></span>
            {Icon && (
              <Icon
                className="w-[20px] h-[20px] shrink-0 transition-transform duration-200 group-hover:scale-105"
                style={{ color: item.color }}
                strokeWidth={1.75}
              />
            )}
            <span
              className={`text-[15.5px] leading-[1.4] sm:whitespace-nowrap transition-all duration-200 group-hover:translate-x-0.5 ${
                isItemActive
                  ? 'text-[#102B78] font-semibold'
                  : 'text-[#3C475B] font-medium group-hover:text-[#111827]'
              }`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

function DropdownKnowUs({ items, activePath, onClose }) {
  return (
    <div
      className="absolute top-full left-0 pt-3.5 z-50 dropdown-enter"
      role="menu"
      aria-label="Know Us submenu"
    >
      {/* Triangular Arrow Indicator */}
      <div className="absolute top-2 left-10 w-3.5 h-3.5 bg-white rotate-45 rounded-[2px] shadow-sm border-l border-t border-gray-100" aria-hidden="true"></div>
      <div className="bg-white rounded-[20px] shadow-[0_20px_50px_rgba(15,23,42,0.14)] border border-gray-100 w-max min-w-[240px] max-w-[calc(100vw-2rem)] p-2.5 relative">
        <DropdownMenuList items={items} activePath={activePath} onClose={onClose} />
      </div>
    </div>
  );
}

function DropdownAnalytics({ items, activePath, onClose }) {
  return (
    <div
      className="absolute top-full left-0 pt-3.5 z-50 dropdown-enter"
      role="menu"
      aria-label="Analytics Driven Collection submenu"
    >
      {/* Triangular Arrow Indicator */}
      <div className="absolute top-2 left-14 w-3.5 h-3.5 bg-white rotate-45 rounded-[2px] shadow-sm border-l border-t border-gray-100" aria-hidden="true"></div>
      <div className="bg-white rounded-[20px] shadow-[0_20px_50px_rgba(15,23,42,0.14)] border border-gray-100 w-max max-w-[calc(100vw-2rem)] p-2.5 relative">
        <DropdownMenuList items={items} activePath={activePath} onClose={onClose} />
      </div>
    </div>
  );
}

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpenForPath, setMobileOpenForPath] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const location = useLocation();
  const headerRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const mobileOpen = mobileOpenForPath === location.pathname;

  const closeAll = useCallback(() => {
    setOpenDropdown(null);
  }, []);

  // Close on click outside
  useEffect(() => {
    const handler = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) closeAll();
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('touchstart', handler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('touchstart', handler);
    };
  }, [closeAll]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') {
        closeAll();
        setMobileOpenForPath(null);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [closeAll]);

  const toggleMobile = () => {
    setMobileOpenForPath((prev) => (prev === location.pathname ? null : location.pathname));
  };

  const toggleDropdown = (label) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  const handleMouseEnter = (label) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  const isActive = (path) => location.pathname === path;
  const isDropdownActive = (children) => children?.some((c) => location.pathname === c.path);

  return (
    <header ref={headerRef} className="bg-[#102B78] sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px] gap-2">
          {/* Left: Brand Logo */}
          <AcennaLogo />

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center gap-1 xl:gap-2" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const isKnowUs = item.label === 'Know Us';
                const isOpen = openDropdown === item.label;
                const active = isDropdownActive(item.children);
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => toggleDropdown(item.label)}
                      className={`flex items-center gap-1.5 px-3 xl:px-4 py-2 rounded-full text-[13px] xl:text-[14px] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                        isOpen || active
                          ? 'bg-[#1760F5] text-white'
                          : 'text-white/90 hover:text-white hover:bg-white/10'
                      }`}
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                    >
                      {item.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      isKnowUs
                        ? <DropdownKnowUs items={item.children} activePath={location.pathname} onClose={closeAll} />
                        : <DropdownAnalytics items={item.children} activePath={location.pathname} onClose={closeAll} />
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeAll}
                  className={`px-3 xl:px-4 py-2 rounded-full text-[13px] xl:text-[14px] font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-[#1760F5] text-white'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Talk to Us CTA */}
          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center gap-2 bg-[#1760F5] text-white px-4 xl:px-5 py-2.5 rounded-full text-[13px] xl:text-[14px] font-medium whitespace-nowrap hover:bg-blue-500 transition-colors shrink-0"
          >
            Talk to Us
            <ArrowRight className="w-4 h-4" />
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={toggleMobile}
            className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#102B78] border-t border-white/10 max-h-[calc(100vh-64px)] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const isExpanded = mobileAccordion === item.label;
                const active = isDropdownActive(item.children);
                return (
                  <div key={item.label}>
                    <button
                      type="button"
                      onClick={() => setMobileAccordion(isExpanded ? null : item.label)}
                      className={`flex items-center justify-between w-full px-4 py-3 rounded-xl transition-colors text-[15px] font-medium ${
                        active ? 'bg-[#1760F5] text-white' : 'text-white/90 hover:text-white hover:bg-white/10'
                      }`}
                      aria-expanded={isExpanded}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                    {isExpanded && (
                      <div className="mt-1.5 mb-2 bg-white rounded-2xl p-2 space-y-1 shadow-lg">
                        {item.children.map((child) => {
                          const Icon = iconMap[child.icon];
                          const isChildActive = isActive(child.path);
                          return (
                            <Link
                              key={child.path}
                              to={child.path}
                              onClick={() => setMobileOpenForPath(null)}
                              className={`relative w-full flex items-center gap-3 pl-4 pr-3 py-2.5 rounded-xl transition-all duration-200 text-[15px] group overflow-hidden ${
                                isChildActive
                                  ? 'bg-[#F3F6FA] text-[#102B78] font-semibold shadow-[inset_0_0_0_1px_rgba(16,43,120,0.06)]'
                                  : 'text-[#3C475B] hover:bg-[#F3F6FA] hover:text-[#111827] font-medium'
                              }`}
                            >
                              <span
                                className={`absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r-full transition-all duration-200 ${
                                  isChildActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-50 group-hover:opacity-100 group-hover:scale-y-100'
                                }`}
                                style={{ backgroundColor: child.color }}
                                aria-hidden="true"
                              ></span>
                              {Icon && <Icon className="w-5 h-5 shrink-0" style={{ color: child.color }} strokeWidth={1.75} />}
                              <span>{child.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpenForPath(null)}
                  className={`block px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                    isActive(item.path) ? 'bg-[#1760F5] text-white' : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-white/10">
              <Link
                to="/contact"
                onClick={() => setMobileOpenForPath(null)}
                className="flex items-center justify-center gap-2 bg-[#1760F5] text-white px-5 py-3 rounded-full text-[15px] font-medium hover:bg-blue-500 transition-colors"
              >
                Talk to Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
