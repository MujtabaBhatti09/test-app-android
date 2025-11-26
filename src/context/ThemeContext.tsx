// import React, { createContext, useContext, useState, useEffect } from 'react';
// import { lightTheme, darkTheme } from '../theme/theme';
// import { StorageService } from '../storage/asyncStorage';

// const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
//   const [isDark, setIsDark] = useState(false);
//   const [customColors, setCustomColors] = useState({});

//   useEffect(() => {
//     loadTheme();
//   }, []);

//   const loadTheme = async () => {
//     const savedTheme = await StorageService.get(StorageService.KEYS.THEME);
//     if (savedTheme) {
//       setIsDark(savedTheme.isDark);
//       setCustomColors(savedTheme.customColors || {});
//     }
//   };

//   const toggleTheme = async () => {
//     const newIsDark = !isDark;
//     setIsDark(newIsDark);
//     await StorageService.save(StorageService.KEYS.THEME, { isDark: newIsDark, customColors });
//   };

//   const updateCustomColors = async (colors) => {
//     setCustomColors(colors);
//     await StorageService.save(StorageService.KEYS.THEME, { isDark, customColors: colors });
//   };

//   const theme = isDark ? darkTheme : lightTheme;
//   const mergedTheme = {
//     ...theme,
//     colors: { ...theme.colors, ...customColors }
//   };

//   return (
//     <ThemeContext.Provider value={{ theme: mergedTheme, isDark, toggleTheme, updateCustomColors }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// export const useAppTheme = () => useContext(ThemeContext);

import React, { createContext, useContext, useState, useEffect } from 'react';
import { lightTheme, darkTheme } from '../theme/theme';
import { StorageService } from '../storage/asyncStorage';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [customColors, setCustomColors] = useState({});

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    const savedTheme = await StorageService.get(StorageService.KEYS.THEME);
    if (savedTheme) {
      setIsDark(savedTheme.isDark);
      setCustomColors(savedTheme.customColors || {});
    }
  };

  const toggleTheme = async () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    await StorageService.save(StorageService.KEYS.THEME, { isDark: newIsDark, customColors });
  };

  const updateCustomColors = async (colors) => {
    setCustomColors(colors);
    await StorageService.save(StorageService.KEYS.THEME, { isDark, customColors: colors });
  };

  const baseTheme = isDark ? darkTheme : lightTheme;

  const mergedTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      ...customColors
    }
  };

  return (
    <ThemeContext.Provider value={{ theme: mergedTheme, isDark, toggleTheme, updateCustomColors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => useContext(ThemeContext);
