import {GluestackUIProvider} from '@/components/ui/gluestack-ui-provider'
import {AuthProvider} from '@/context/authContext'
import ThemeProvider from '@/context/themeProvider'
import {ICharacter} from '@/models/databaseTypes'
import {OverlayProvider} from '@gluestack-ui/overlay'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {Stack} from 'expo-router'
import {createContext, useState, type FunctionComponent} from 'react'
import 'react-native-gesture-handler'
import {GestureHandlerRootView} from 'react-native-gesture-handler'
import {SafeAreaProvider} from 'react-native-safe-area-context'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: !__DEV__,
      staleTime: Infinity,
    },
  },
})
interface ICharacterContext {
  currentCharacter: ICharacter | null
  changeCurrentCharacter: (newCharacter: ICharacter | null) => void
}

export const CharacterContext = createContext<ICharacterContext>({
  currentCharacter: null,
  changeCurrentCharacter: (): void => {
    console.warn('An implementation for this method has not been provided.')
  },
})

const RootLayout: FunctionComponent = () => {
  const [currentCharacter, setCurrentCharacter] = useState<ICharacter | null>(null)

  const changeCurrentCharacter = (newCharacter: ICharacter | null) => {
    setCurrentCharacter(newCharacter)
  }

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView>
        <GluestackUIProvider>
          <OverlayProvider>
            <ThemeProvider>
              <AuthProvider>
                <CharacterContext.Provider value={{currentCharacter, changeCurrentCharacter}}>
                  <SafeAreaProvider>
                    <Stack screenOptions={{headerShown: false}}>
                      <Stack.Screen name="index" redirect />
                      <Stack.Screen name="login/index" />
                      <Stack.Screen name="characters/index" />
                      <Stack.Screen name="calendar/index" />
                      <Stack.Screen name="[characterId]" />
                      <Stack.Screen name="register/index" />
                    </Stack>
                  </SafeAreaProvider>
                </CharacterContext.Provider>
              </AuthProvider>
            </ThemeProvider>
          </OverlayProvider>
        </GluestackUIProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  )
}

export default RootLayout
