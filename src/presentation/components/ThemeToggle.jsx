import Button from './Button.jsx'
import './ThemeToggle.css'

export default function ThemeToggle({
  theme,
  onToggleTheme,
  darkLabel,
  lightLabel,
}) {
  const isDark = theme === 'dark'

  return (
    <Button
      type="button"
      variant="theme"
      className="theme-toggle"
      onClick={onToggleTheme}
      aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      aria-pressed={isDark}
    >
      {isDark ? lightLabel : darkLabel}
    </Button>
  )
}
