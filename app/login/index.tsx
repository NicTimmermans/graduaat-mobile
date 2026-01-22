import {LoginForm} from '@/components/custom/loginForm'
import {Box} from '@/components/ui/box'
import {Text} from '@/components/ui/text'
import {VStack} from '@/components/ui/vstack'
import {useAuth} from '@/context/authContext'
import * as Haptics from 'expo-haptics'
import {Link, Redirect} from 'expo-router'
import React, {FunctionComponent, useState} from 'react'
import {SafeAreaView} from 'react-native-safe-area-context'

const LoginPage: FunctionComponent = () => {
  const {login, isPending, isAuthenticated, authChecked} = useAuth()
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (email: string, password: string) => {
    try {
      await login({email, password})
    } catch (err) {
      setError((err as Error).message)
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
    }
  }

  if (!authChecked) {
    return (
      <SafeAreaView style={{flex: 1}}>
        <Box className="items-center p-6">
          <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Loading...</Text>
        </Box>
      </SafeAreaView>
    )
  }
  if (isAuthenticated) {
    return <Redirect href="/characters" />
  }

  return (
    <Box className="flex-1 bg-white dark:bg-gray-900">
      <Box className="flex-1 items-center justify-center px-6">
        <VStack space="lg" className="w-full max-w-md">
          <Text className="text-2xl font-bold text-center text-gray-900 dark:text-gray-100">Login</Text>

          <LoginForm
            isLoading={isPending}
            onSubmit={(email, password) => {
              handleSubmit(email, password)
            }}
            error={error}
          />

          <Box className="items-center pt-2">
            <Text className="text-sm text-gray-600 dark:text-gray-400">Don’t have an account?</Text>

            <Link href="/register" asChild>
              <Text className="text-sm font-semibold text-blue-600 dark:text-blue-400">Create an account</Text>
            </Link>
          </Box>
        </VStack>
      </Box>
    </Box>
  )
}
export default LoginPage
