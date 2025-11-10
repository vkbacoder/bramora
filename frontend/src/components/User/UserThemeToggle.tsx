import { useTheme } from '../../context/ThemeContext'; // Import your existing hook
import { Icon } from '@iconify/react';

export default function UserThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        background: 'none',
        border: '1px solid #eee',
        borderRadius: '99px',
        padding: '6px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Icon icon="mdi:weather-sunny" fontSize={22} />
      ) : (
        <Icon icon="mdi:weather-night" fontSize={22} />
      )}
    </button>
  );
}