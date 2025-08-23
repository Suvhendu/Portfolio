import React, { useState } from 'react';
import {
  Fab,
  Tooltip,
  Zoom,
  useTheme,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

const ThemeToggleFab = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: 24,
  right: 24,
  zIndex: 1000,
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  boxShadow: theme.shadows[8],
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
    transform: 'scale(1.1) rotate(180deg)',
    boxShadow: theme.shadows[12],
  },
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:active': {
    transform: 'scale(0.95)',
  },
}));

const ThemeToggle = ({ onThemeChange, currentTheme }) => {
  const theme = useTheme();
  const [isThemeChanging, setIsThemeChanging] = useState(false);

  const toggleTheme = () => {
    setIsThemeChanging(true);
    // Add a small delay for smooth animation
    setTimeout(() => {
      onThemeChange();
      setIsThemeChanging(false);
    }, 200);
  };

  const isDarkMode = currentTheme === 'dark';

  return (
    <Tooltip 
      title={`Switch to ${isDarkMode ? 'light' : 'dark'} theme`} 
      TransitionComponent={Zoom} 
      arrow
      placement="left"
    >
      <ThemeToggleFab
        onClick={toggleTheme}
        aria-label="toggle theme"
        size="large"
        disabled={isThemeChanging}
        sx={{
          animation: isThemeChanging ? 'spin 0.4s ease-in-out' : 'none',
          '@keyframes spin': {
            '0%': { transform: 'rotate(0deg)' },
            '100%': { transform: 'rotate(360deg)' },
          },
        }}
      >
        {isDarkMode ? <Brightness7Icon /> : <Brightness4Icon />}
      </ThemeToggleFab>
    </Tooltip>
  );
};

export default ThemeToggle;
