import React, {useState} from 'react'

import {Box} from '../ui/box'
import {Button, ButtonText} from '../ui/button'
import {
  FormControl,
  FormControlErrorText,
  FormControlHelperText,
  FormControlLabel,
  FormControlLabelText,
} from '../ui/form-control'
import {Input, InputField} from '../ui/input'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'

type LoginFormProps = {
  onSubmit: (email: string, password: string) => void
  isLoading?: boolean
  error?: string | null
}

export function LoginForm({onSubmit, isLoading = false, error}: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

  const isEmailInvalid = !emailRegex.test(email)
  const isPasswordInvalid = password.length < 8 || password.length > 100

  return (
    <Box className="w-full max-w-md mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
      <VStack space="md">
        <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Sign In</Text>

        <FormControl isInvalid={isEmailInvalid}>
          <FormControlLabel>
            <FormControlLabelText>Email</FormControlLabelText>
          </FormControlLabel>

          <Input>
            <InputField
              placeholder="you@example.com"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />
          </Input>

          {!isEmailInvalid ? (
            <FormControlHelperText>Enter the email you signed up with</FormControlHelperText>
          ) : (
            <FormControlErrorText>Please enter a valid email address</FormControlErrorText>
          )}
        </FormControl>

        <FormControl isInvalid={isPasswordInvalid}>
          <FormControlLabel>
            <FormControlLabelText>Password</FormControlLabelText>
          </FormControlLabel>

          <Input>
            <InputField placeholder="••••••••" secureTextEntry value={password} onChangeText={setPassword} />
          </Input>

          {!isPasswordInvalid ? (
            <FormControlHelperText>Must be at least 8 characters</FormControlHelperText>
          ) : (
            <FormControlErrorText>Password must be at between 8 and 100 characters</FormControlErrorText>
          )}
        </FormControl>

        {error ? <Text className="text-sm text-red-600 dark:text-red-400">{error}</Text> : null}

        <Button onPress={() => onSubmit(email, password)} isDisabled={isLoading || isEmailInvalid || isPasswordInvalid}>
          <ButtonText>{isLoading ? 'Signing in...' : 'Sign In'}</ButtonText>
        </Button>
      </VStack>
    </Box>
  )
}
