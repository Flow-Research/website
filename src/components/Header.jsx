import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CaretDown, List, X } from '@phosphor-icons/react'
import styles from './Header.module.css'
import { topNav, researchMenu, resourcesMenu } from '../data/navigation.js'
import logo from '../images/logo.svg'

const MENUS = {
  research: researchMenu,
  resources: resourcesMenu,
}

function MegaLink({ item, onNavigate }) {
  return (
    <a
      className={styles.megaLink}
      href={item.href || '#'}
      onClick={(e) => onNavigate(e, item.href || '#')}
    >
      {item.icon ? (
        <span className={styles.megaLinkIcon} aria-hidden="true">
          <img src={item.icon} alt="" />
        </span>
      ) : null}
      <span className={styles.megaLinkText}>
        <span className={styles.megaLinkLabel}>
          {item.label}
          {item.external ? <ArrowUpRight size={14} weight="bold" className={styles.megaExternal} aria-hidden="true" /> : null}
        </span>
        {item.description ? <span className={styles.megaLinkDesc}>{item.description}</span> : null}
      </span>
    </a>
  )
}

function ResearchMenuContent({ menu, onNavigate }) {
  return (
    <div className={styles.megaInner}>
      <div className={styles.megaIntro}>
        <p className={styles.megaEyebrow}>{menu.eyebrow}</p>
        <h2 className={styles.megaTitle}>{menu.heading}</h2>
        <a className={styles.megaCta} href={menu.cta.href} onClick={(e) => onNavigate(e, menu.cta.href)}>
          <span>{menu.cta.label}</span>
          <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
        </a>
      </div>

      <div className={styles.megaContent}>
        {menu.groups.map((group) => (
          <div className={styles.megaGroup} key={group.title}>
            <p className={styles.megaGroupTitle}>{group.title}</p>
            <ul className={styles.megaList}>
              {group.items.map((item) => (
                <li key={item.label}>
                  <MegaLink item={item} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function ResourcesMenuContent({ menu, onNavigate }) {
  const featured = menu.featured
  return (
    <div className={`${styles.megaInner} ${styles.megaInnerResources}`}>
      <div className={styles.megaIntro}>
        <p className={styles.megaEyebrow}>{menu.eyebrow}</p>
        <h2 className={styles.megaTitle}>{menu.heading}</h2>
        <a className={styles.megaCta} href={menu.cta.href} onClick={(e) => onNavigate(e, menu.cta.href)}>
          <span>{menu.cta.label}</span>
          <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
        </a>
      </div>

      <div className={styles.megaContentResources}>
        <div className={styles.megaGroup}>
          <p className={styles.megaGroupTitle}>Explore</p>
          <ul className={`${styles.megaList} ${styles.megaListTwoCol}`}>
            {menu.items.map((item) => (
              <li key={item.label}>
                <MegaLink item={item} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </div>

        {featured ? (
          <div className={styles.featuredPanel}>
            <p className={styles.featuredEyebrow}>{featured.eyebrow}</p>
            <a className={styles.featuredCard} href={featured.href || '#'} onClick={(e) => onNavigate(e, featured.href || '#')}>
              <div className={styles.featuredIconWrap} aria-hidden="true">
                {featured.icon ? <img src={featured.icon} alt="" className={styles.featuredIcon} /> : null}
              </div>
              <div className={styles.featuredBody}>
                <span className={styles.featuredTitle}>
                  {featured.title}
                  {featured.external ? <ArrowUpRight size={14} weight="bold" className={styles.megaExternal} aria-hidden="true" /> : null}
                </span>
                <span className={styles.featuredDesc}>{featured.description}</span>
                <span className={styles.featuredMeta}>Resource</span>
              </div>
            </a>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const [renderedMenu, setRenderedMenu] = useState('research')
  const headerRef = useRef(null)
  const closeTimeoutRef = useRef(null)

  const clearCloseTimeout = useCallback(() => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }, [])

  const openMenu = (id) => {
    clearCloseTimeout()
    setRenderedMenu(id)
    setActiveMenu(id)
  }

  const scheduleClose = () => {
    clearCloseTimeout()
    closeTimeoutRef.current = window.setTimeout(() => {
      setActiveMenu(null)
      closeTimeoutRef.current = null
    }, 140)
  }

  const closeAll = useCallback(() => {
    clearCloseTimeout()
    setMobileOpen(false)
    setMobileExpanded(null)
    setActiveMenu(null)
  }, [clearCloseTimeout])

  useEffect(() => () => clearCloseTimeout(), [clearCloseTimeout])

  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [mobileOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeAll()
        // return focus to the active trigger if possible
        const trigger = headerRef.current?.querySelector('[data-menu-trigger][aria-expanded="true"]')
        if (trigger instanceof HTMLElement) trigger.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeAll])

  useEffect(() => {
    if (!activeMenu) return
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMenu(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [activeMenu])

  const handleAnchorNavigate = (e, href) => {
    if (!href || href === '#') {
      e.preventDefault()
      closeAll()
      return
    }

    if (href.startsWith('#')) {
      e.preventDefault()
      const targetId = href.slice(1)
      const target = targetId ? document.getElementById(targetId) : null
      const wasMobileOpen = mobileOpen
      closeAll()
      if (!target) {
        window.history.pushState(null, '', href)
        return
      }
      const scrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      const scrollToTarget = () => {
        target.scrollIntoView({ behavior: scrollBehavior, block: 'start' })
        window.history.pushState(null, '', href)
      }
      if (wasMobileOpen) window.requestAnimationFrame(scrollToTarget)
      else scrollToTarget()
      return
    }

    // external or normal link
    closeAll()
  }

  const handleNavClick = (e, item) => {
    handleAnchorNavigate(e, item.href || '#')
  }

  const handleTriggerClick = (id) => {
    clearCloseTimeout()
    setActiveMenu((current) => {
      const next = current === id ? null : id
      if (next) setRenderedMenu(next)
      return next
    })
  }

  const handleTriggerKeyDown = (e, id) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      openMenu(id)
      // focus first link in panel after render
      window.requestAnimationFrame(() => {
        const firstLink = headerRef.current?.querySelector('[data-mega-panel="true"] a[href]')
        if (firstLink instanceof HTMLElement) firstLink.focus()
      })
    }
    if (e.key === 'Enter' || e.key === ' ') {
      // button handles this natively
    }
  }

  const activeMenuConfig = activeMenu ? MENUS[activeMenu] : null
  const renderedMenuId = renderedMenu

  const handleHeaderBlur = (e) => {
    const next = e.relatedTarget
    if (!next) return
    if (headerRef.current && !headerRef.current.contains(next)) {
      setActiveMenu(null)
    }
  }

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${activeMenu ? styles.menuOpen : ''}`}
      onPointerLeave={scheduleClose}
      onPointerEnter={clearCloseTimeout}
      onBlur={handleHeaderBlur}
    >
      <div className={styles.inner}>
        <a className={styles.brand} href="#" aria-label="Flow Research home" onClick={(e) => { e.preventDefault(); closeAll(); window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }}>
          <img src={logo} alt="Flow Research" className={styles.brandLogo} />
        </a>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {topNav.map((item) => {
            const hasMenu = item.id === 'research' || item.id === 'resources'
            if (hasMenu) {
              const isOpen = activeMenu === item.id
              return (
                <div
                  key={item.id}
                  className={styles.navItem}
                  onPointerEnter={() => openMenu(item.id)}
                  onFocus={() => openMenu(item.id)}
                >
                  <button
                    type="button"
                    data-menu-trigger={item.id}
                    className={`${styles.navLink} ${styles.navButton} ${isOpen ? styles.navLinkOpen : ''}`}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls={`mega-menu-${item.id}`}
                    onClick={() => handleTriggerClick(item.id)}
                    onKeyDown={(e) => handleTriggerKeyDown(e, item.id)}
                  >
                    <span>{item.label}</span>
                    <CaretDown
                      size={14}
                      weight="bold"
                      className={`${styles.navCaret} ${isOpen ? styles.navCaretOpen : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )
            }

            return (
              <a
                key={item.id}
                className={styles.navLink}
                href={item.href || '#'}
                onClick={(e) => handleNavClick(e, item)}
                onPointerEnter={() => { clearCloseTimeout(); setActiveMenu(null) }}
                onFocus={() => setActiveMenu(null)}
              >
                <span>{item.label}</span>
                {item.id === 'learn' && (
                  <ArrowUpRight size={14} weight="bold" className={styles.navCaretArrow} aria-hidden="true" />
                )}
              </a>
            )
          })}
        </nav>

        <div className={styles.actions}>
          <a className={styles.signInBtn} href="#" onClick={(e) => e.preventDefault()}>Sign in</a>
          <a className={styles.talkBtn} href="#" onClick={(e) => e.preventDefault()}>Talk to our team</a>
        </div>

        <button
          type="button"
          className={styles.mobileToggle}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => {
            setMobileOpen((v) => !v)
            setActiveMenu(null)
          }}
        >
          {mobileOpen ? <X size={22} aria-hidden="true" /> : <List size={22} aria-hidden="true" />}
        </button>
      </div>

      {/* Desktop mega menu */}
      <div
        className={`${styles.megaShell} ${activeMenu ? styles.megaShellOpen : ''}`}
        aria-hidden={!activeMenu}
      >
        <div className={styles.megaBridge} aria-hidden="true" />
        <div
          id={activeMenu ? `mega-menu-${activeMenu}` : `mega-menu-${renderedMenuId}`}
          className={`${styles.megaPanel} ${activeMenu ? styles.megaPanelOpen : ''}`}
          role="region"
          aria-label={activeMenuConfig ? `${activeMenuConfig.eyebrow} menu` : `${MENUS[renderedMenuId]?.eyebrow || 'Navigation'} menu`}
          data-mega-panel="true"
          onPointerEnter={clearCloseTimeout}
          onPointerLeave={scheduleClose}
        >
          <div className={styles.megaPanelInner} key={renderedMenuId}>
            {renderedMenuId === 'research' && <ResearchMenuContent menu={MENUS.research} onNavigate={handleAnchorNavigate} />}
            {renderedMenuId === 'resources' && <ResourcesMenuContent menu={MENUS.resources} onNavigate={handleAnchorNavigate} />}
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobilePanel} id="mobile-nav">
          <ul className={styles.mobileNavList}>
            {topNav.map((item) => {
              const hasMenu = item.id === 'research' || item.id === 'resources'
              if (!hasMenu) {
                return (
                  <li key={item.id} className={styles.mobileNavItem}>
                    <a className={styles.mobileNavLink} href={item.href || '#'} onClick={(e) => handleNavClick(e, item)}>
                      <span>{item.label}</span>
                      {item.id === 'learn' ? <ArrowUpRight size={16} weight="bold" className={styles.mobileExternalIcon} aria-hidden="true" /> : null}
                    </a>
                  </li>
                )
              }

              const isExpanded = mobileExpanded === item.id
              const menu = MENUS[item.id]
              return (
                <li key={item.id} className={styles.mobileNavItem}>
                  <button
                    type="button"
                    className={`${styles.mobileNavButton} ${isExpanded ? styles.mobileNavButtonOpen : ''}`}
                    aria-expanded={isExpanded}
                    aria-controls={`mobile-menu-${item.id}`}
                    onClick={() => setMobileExpanded((v) => (v === item.id ? null : item.id))}
                  >
                    <span>{item.label}</span>
                    <CaretDown
                      size={16}
                      weight="bold"
                      className={`${styles.mobileCaret} ${isExpanded ? styles.mobileCaretOpen : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded && (
                    <div className={styles.mobileSub} id={`mobile-menu-${item.id}`}>
                      {item.id === 'research' && menu.groups.map((group) => (
                        <div className={styles.mobileSubGroup} key={group.title}>
                          <p className={styles.mobileSubTitle}>{group.title}</p>
                          <ul className={styles.mobileSubList}>
                            {group.items.map((entry) => (
                              <li key={entry.label}>
                                <a className={styles.mobileSubLink} href={entry.href || '#'} onClick={(e) => handleAnchorNavigate(e, entry.href || '#')}>
                                  {entry.icon ? <img src={entry.icon} alt="" className={styles.mobileSubIcon} /> : null}
                                  <span>{entry.label}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {item.id === 'resources' && (
                        <ul className={styles.mobileSubList}>
                          {menu.items.map((entry) => (
                            <li key={entry.label}>
                              <a className={styles.mobileSubLink} href={entry.href || '#'} onClick={(e) => handleAnchorNavigate(e, entry.href || '#')}>
                                {entry.icon ? <img src={entry.icon} alt="" className={styles.mobileSubIcon} /> : null}
                                <span className={styles.mobileSubTextWrap}>
                                  <span className={styles.mobileSubLabel}>{entry.label}</span>
                                  {entry.description ? <span className={styles.mobileSubDesc}>{entry.description}</span> : null}
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                      <a className={styles.mobileTopCta} href={menu.cta.href} onClick={(e) => handleAnchorNavigate(e, menu.cta.href)}>
                        {menu.cta.label}
                      </a>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
          <div className={styles.mobileActions}>
            <a className={styles.signInBtnMobile} href="#" onClick={(e) => e.preventDefault()}>Sign in</a>
            <a className={styles.talkBtnMobile} href="#" onClick={(e) => e.preventDefault()}>Talk to our team</a>
          </div>
        </div>
      )}
    </header>
  )
}
