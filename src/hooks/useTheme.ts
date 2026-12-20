import { useCallback, useEffect, useRef, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

function applyThemeClass(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function getSystemTheme(): Theme {
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

function getInitialTheme(): Theme {
  // 首屏内联脚本已按相同顺序设置 dark class，优先以 DOM 为准
  if (document.documentElement.classList.contains('dark')) return 'dark'
  // 内联脚本未生效时按同一顺序推导：存储优先，其次系统偏好
  return getStoredTheme() ?? getSystemTheme()
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  // 存储中已有有效值说明用户手动选择过，不再跟随系统偏好
  const hasManualChoice = useRef(getStoredTheme() !== null)

  useEffect(() => {
    applyThemeClass(theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY)
    const handleChange = (event: MediaQueryListEvent) => {
      if (!hasManualChoice.current) {
        const next: Theme = event.matches ? 'dark' : 'light'
        // 先同步 DOM class，确保依赖 theme 的子组件 effect 读取到新主题的 CSS 变量
        applyThemeClass(next)
        setTheme(next)
      }
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    hasManualChoice.current = true
    // 先同步 DOM class，确保依赖 theme 的子组件 effect 读取到新主题的 CSS 变量
    applyThemeClass(next)
    setTheme(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // localStorage 不可用时仅当前会话生效
    }
  }, [theme])

  return { theme, toggleTheme }
}
