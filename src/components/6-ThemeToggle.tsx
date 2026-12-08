import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

/**
 * Header control that switches the portfolio between the dark brand look
 * and the light paper mode. The visitor's pick is remembered on their device.
 */
export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label={
        isLight
          ? 'Switch to dark mode | التبديل للوضع الغامق'
          : 'Switch to light mode | التبديل للوضع الفاتح'
      }
      aria-pressed={isLight}
      title={isLight ? 'الوضع الغامق' : 'الوضع الفاتح'}
      data-theme-current={theme}
    >
      {isLight ? (
        <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
      ) : (
        <Sun className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
      )}
    </button>
  );
};
