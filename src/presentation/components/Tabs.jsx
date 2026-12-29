import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import './Tabs.css'

function readTabFromHash(hashPrefix, validIds) {
  if (typeof window === 'undefined') return null
  const raw = window.location.hash.replace(/^#/, '')
  if (!raw) return null
  if (hashPrefix) {
    const prefix = `${hashPrefix}/`
    if (raw.startsWith(prefix)) {
      const candidate = raw.slice(prefix.length)
      if (validIds.includes(candidate)) return candidate
    }
    return null
  }
  return validIds.includes(raw) ? raw : null
}

/**
 * Componente reutilizable de pestañas accesibles.
 * - role="tablist", role="tab", role="tabpanel"
 * - Navegación con flechas del teclado, Home y End
 * - Refleja la pestaña activa en el hash de la URL (#<hashPrefix>/<tabId>)
 * - Desplazamiento horizontal en móvil
 * - Transición suave con respeto a prefers-reduced-motion
 */
export default function Tabs({
  tabs,
  ariaLabel,
  idPrefix,
  hashPrefix,
  defaultTabId,
  activeTabId: controlledActiveId,
  onTabChange,
  variant = 'default',
}) {
  const reduceMotion = useReducedMotion()
  const tabRefs = useRef([])
  const validIds = tabs.map((tab) => tab.id)
  const fallbackId = defaultTabId ?? tabs[0]?.id ?? ''

  const [internalId, setInternalId] = useState(() => {
    const fromHash = readTabFromHash(hashPrefix, validIds)
    return fromHash ?? fallbackId
  })

  const activeId =
    controlledActiveId && validIds.includes(controlledActiveId)
      ? controlledActiveId
      : validIds.includes(internalId)
        ? internalId
        : fallbackId

  const selectTab = useCallback(
    (nextId, { updateHash = true } = {}) => {
      if (!validIds.includes(nextId)) return
      if (controlledActiveId === undefined) {
        setInternalId(nextId)
      }
      onTabChange?.(nextId)
      if (updateHash && hashPrefix && typeof window !== 'undefined') {
        const nextHash = `#${hashPrefix}/${nextId}`
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, '', nextHash)
        }
      }
    },
    [controlledActiveId, hashPrefix, onTabChange, validIds],
  )

  useEffect(() => {
    if (!hashPrefix || typeof window === 'undefined') return
    const handleHashChange = () => {
      const fromHash = readTabFromHash(hashPrefix, validIds)
      if (fromHash) {
        selectTab(fromHash, { updateHash: false })
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [hashPrefix, selectTab, validIds])

  const handleKeyDown = (event, currentIndex) => {
    let nextIndex = null
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % tabs.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1
    }

    if (nextIndex === null) return
    event.preventDefault()
    const nextTab = tabs[nextIndex]
    selectTab(nextTab.id)
    const nextBtn = tabRefs.current[nextIndex]
    if (nextBtn) {
      nextBtn.focus()
      nextBtn.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', inline: 'nearest', block: 'nearest' })
    }
  }

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0]
  const tabDomId = (tabId) => `${idPrefix}-tab-${tabId}`
  const panelDomId = (tabId) => `${idPrefix}-panel-${tabId}`

  return (
    <div className={`tabs tabs--${variant}`}>
      <div className="tabs__list-wrap">
        <div
          className="tabs__list"
          role="tablist"
          aria-label={ariaLabel}
        >
          {tabs.map((tab, index) => {
            const isSelected = tab.id === activeId
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                type="button"
                role="tab"
                id={tabDomId(tab.id)}
                aria-selected={isSelected}
                aria-controls={panelDomId(tab.id)}
                tabIndex={isSelected ? 0 : -1}
                className={`tabs__tab${isSelected ? ' is-active' : ''}`}
                onClick={() => selectTab(tab.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge !== null && (
                  <span className="tabs__badge">{tab.badge}</span>
                )}
                {isSelected && (
                  <motion.span
                    className="tabs__indicator"
                    layoutId={reduceMotion ? undefined : `${idPrefix}-indicator`}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    aria-hidden="true"
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {activeTab && (
        <div
          key={activeTab.id}
          role="tabpanel"
          id={panelDomId(activeTab.id)}
          aria-labelledby={tabDomId(activeTab.id)}
          tabIndex={0}
          className="tabs__panel"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={
                reduceMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' }
              }
            >
              {activeTab.content}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
