import {IDndClass} from '@/models/databaseTypes'
import React, {useState} from 'react'
import {Pressable} from 'react-native'
import {Box} from '../ui/box'
import {Button, ButtonText} from '../ui/button'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'

type RaceSelectProps = {
  classes: IDndClass[]
  onSubmit: (selected: IDndClass) => void
  isLoading?: boolean
}

export function ClassSelect({classes, onSubmit, isLoading = false}: RaceSelectProps) {
  const [selectedClass, setSelectedClass] = useState<IDndClass>(classes[0])

  const setClass = (cls: IDndClass) => {
    setSelectedClass(cls)
  }

  return (
    <Box className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      <VStack space="md">
        <Button onPress={() => onSubmit(selectedClass)} disabled={isLoading}>
          <ButtonText>Confirm</ButtonText>
        </Button>

        <VStack space="sm">
          {classes.map(cls => {
            const isSelected = cls.id === selectedClass.id

            return (
              <Pressable key={cls.id} onPress={() => setClass(cls)}>
                {({pressed}) => (
                  <Box
                    className={`
                      border rounded-lg p-3
                      ${pressed ? 'opacity-80' : 'opacity-100'}
                      ${isSelected ? 'border-blue-500 bg-blue-500 dark:bg-blue-900' : 'border-gray-200 dark:border-gray-700'}
                    `}>
                    <Box
                      className={`
                            bg-white dark:bg-gray-800
                            border border-gray-200 dark:border-gray-700
                            rounded-lg p-4
                        `}>
                      <VStack space="sm">
                        <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">{cls.name}</Text>
                        <Text className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                          {cls.description}
                        </Text>
                      </VStack>
                    </Box>
                  </Box>
                )}
              </Pressable>
            )
          })}
        </VStack>
      </VStack>
    </Box>
  )
}
