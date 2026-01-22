import '@/global.css'
import {DefaultTheme, ThemeProvider as NavigationThemeProvider} from '@react-navigation/native'
import {StatusBar} from 'expo-status-bar'
import type {FunctionComponent, PropsWithChildren} from 'react'
import {useColorScheme} from 'react-native'
import colors from 'tailwindcss/colors'

interface Theme {
  dark: boolean
  colors: {
    primary: string
    background: string
    card: string
    text: string
    border: string
    notification: string
  }
}

const darkTheme: Theme = {
  dark: true,
  colors: {
    primary: colors.neutral[100],
    background: colors.black,
    card: colors.neutral[950],
    text: colors.neutral[300],
    border: colors.neutral[500],
    notification: colors.neutral[700],
  },
}

const lightTheme: Theme = {
  dark: false,
  colors: {
    primary: colors.neutral[900],
    background: colors.neutral[50],
    card: colors.neutral[100],
    text: colors.neutral[800],
    border: colors.neutral[500],
    notification: colors.neutral[700],
  },
}

const ThemeProvider: FunctionComponent<PropsWithChildren> = ({children}) => {
  const isDark = useColorScheme() === 'dark'
  const activeTheme = isDark ? darkTheme : lightTheme

  return (
    <NavigationThemeProvider value={{...DefaultTheme, ...activeTheme}}>
      <StatusBar backgroundColor={activeTheme.colors.background} />
      {children}
    </NavigationThemeProvider>
  )
}

export default ThemeProvider
