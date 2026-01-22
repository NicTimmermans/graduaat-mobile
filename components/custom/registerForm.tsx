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

type RegisterFormProps = {
  onSubmit: (email: string, password: string, passwordConfirmation: string, username: string) => void
  isLoading?: boolean
  error?: string | null
}

export function RegisterForm({onSubmit, isLoading = false, error}: RegisterFormProps) {
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

  const isEmailInvalid = !emailRegex.test(email)
  const isUsernameInvalid = username.length < 3
  const isPasswordInvalid = password.length < 8 || password.length > 100
  const doPasswordsMatch = password === passwordConfirm

  const isFormInvalid = isEmailInvalid || isUsernameInvalid || isPasswordInvalid || !doPasswordsMatch

  return (
    <Box className="w-full max-w-md mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
      <VStack space="md">
        <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Create Account</Text>

        <FormControl isInvalid={isEmailInvalid}>
          <FormControlLabel>
            <FormControlLabelText>Email</FormControlLabelText>
          </FormControlLabel>

          <Input>
            <InputField
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />
          </Input>

          {isEmailInvalid ? (
            <FormControlErrorText>Please enter a valid email address</FormControlErrorText>
          ) : (
            <FormControlHelperText>We’ll never share your email</FormControlHelperText>
          )}
        </FormControl>

        <FormControl isInvalid={isUsernameInvalid}>
          <FormControlLabel>
            <FormControlLabelText>Username</FormControlLabelText>
          </FormControlLabel>

          <Input>
            <InputField placeholder="wizard123" autoCapitalize="none" value={username} onChangeText={setUsername} />
          </Input>

          {isUsernameInvalid ? (
            <FormControlErrorText>Username must be at least 3 characters</FormControlErrorText>
          ) : (
            <FormControlHelperText>This will be your public name</FormControlHelperText>
          )}
        </FormControl>

        <FormControl isInvalid={isPasswordInvalid}>
          <FormControlLabel>
            <FormControlLabelText>Password</FormControlLabelText>
          </FormControlLabel>

          <Input>
            <InputField placeholder="••••••••" secureTextEntry value={password} onChangeText={setPassword} />
          </Input>

          {isPasswordInvalid ? (
            <FormControlErrorText>Password must be at least 6 characters</FormControlErrorText>
          ) : (
            <FormControlHelperText>Use a strong password</FormControlHelperText>
          )}
        </FormControl>

        <FormControl isInvalid={!doPasswordsMatch}>
          <FormControlLabel>
            <FormControlLabelText>Confirm Password</FormControlLabelText>
          </FormControlLabel>

          <Input>
            <InputField
              placeholder="••••••••"
              secureTextEntry
              value={passwordConfirm}
              onChangeText={setPasswordConfirm}
            />
          </Input>

          {!doPasswordsMatch ? (
            <FormControlErrorText>Passwords do not match</FormControlErrorText>
          ) : (
            <FormControlHelperText>Re-enter your password</FormControlHelperText>
          )}
        </FormControl>

        {error ? <Text className="text-sm text-red-600 dark:text-red-400">{error}</Text> : null}

        <Button
          onPress={() => onSubmit(email, password, passwordConfirm, username)}
          isDisabled={isLoading || isFormInvalid}>
          <ButtonText>{isLoading ? 'Creating account...' : 'Create Account'}</ButtonText>
        </Button>
      </VStack>
    </Box>
  )
}
