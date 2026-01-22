import React from 'react'

import {Box} from '../ui/box'
import {Button, ButtonText} from '../ui/button'
import {HStack} from '../ui/hstack'
import {Text} from '../ui/text'

type LevelupHeaderProps = {
  level: number
  onCancel: () => void
}
export function LevelupHeader({level, onCancel}: LevelupHeaderProps) {
  return (
    <Box className="flex-1 bg-white dark:bg-gray-900">
      <HStack className="items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Level: {level}</Text>
        <Button onPress={onCancel}>
          <ButtonText>Cancel</ButtonText>
        </Button>
      </HStack>
    </Box>
  )
}
