import {Stack} from 'expo-router'
import type {FunctionComponent} from 'react'

const StackLayout: FunctionComponent = () => {
  return (
    <>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: 'Index',
            headerBackVisible: false,
            headerShown: false,
            animation: 'fade',
          }}
        />
        <Stack.Screen
          name="levelup"
          options={{
            title: 'Level up',
            headerBackVisible: false,
            headerShown: false,
            animation: 'fade',
          }}
        />
        <Stack.Screen
          name="mainClasses"
          options={{
            title: 'Level up',
            headerBackVisible: false,
            headerShown: false,
            animation: 'fade',
          }}
        />
        <Stack.Screen
          name="[classId]"
          options={{
            title: 'Level up',
            headerBackVisible: false,
            headerShown: false,
            animation: 'fade',
          }}
        />
      </Stack>
    </>
  )
}

export default StackLayout
