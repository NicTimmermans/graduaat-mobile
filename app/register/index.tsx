import {RegisterForm} from '@/components/custom/registerForm'
import {Box} from '@/components/ui/box'
import {Text} from '@/components/ui/text'
import {VStack} from '@/components/ui/vstack'
import {useAuth} from '@/context/authContext'
import * as Haptics from 'expo-haptics'
import {Link, Redirect} from 'expo-router'
import React, {FunctionComponent, useState} from 'react'
import {SafeAreaView} from 'react-native-safe-area-context'

const RegisterPage: FunctionComponent = () => {
  const {register, isRegisterPending, isAuthenticated, authChecked} = useAuth()
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (email: string, password: string, passwordConfirmation: string, username: string) => {
    try {
      await register({email, password, passwordConfirmation, username})
    } catch (err) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
      setError((err as Error).message)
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
          <Text className="text-2xl font-bold text-center text-gray-900 dark:text-gray-100">Register</Text>

          <RegisterForm
            isLoading={isRegisterPending}
            onSubmit={(email, password, passwordConfirmation, username) => {
              handleSubmit(email, password, passwordConfirmation, username)
            }}
            error={error}
          />

          <Box className="items-center pt-2">
            <Text className="text-sm text-gray-600 dark:text-gray-400">Already have an account?</Text>

            <Link href="/login">
              <Text className="text-sm font-semibold text-blue-600 dark:text-blue-400">Sign In</Text>
            </Link>
          </Box>
        </VStack>
      </Box>
    </Box>
  )
}
export default RegisterPage
