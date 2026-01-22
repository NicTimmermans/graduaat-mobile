import {ICharacter} from '@/models/databaseTypes'
import React, {useState} from 'react'
import {Pressable} from 'react-native'
import {Box} from '../ui/box'
import {HStack} from '../ui/hstack'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'

type RaceSelectProps = {
  characters: ICharacter[]
  selectedValue?: string
  onChange?: (selected: string) => void
}

export function CharacterSelect({characters, selectedValue, onChange}: RaceSelectProps) {
  const [selectedCharacter, setSelectedCharacter] = useState<string>(selectedValue ?? '')

  const noneSelected = selectedCharacter === ''

  const setCharacter = (characterId: string) => {
    setSelectedCharacter(characterId)
    onChange?.(characterId)
  }

  return (
    <Box className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      <VStack space="md">
        <HStack space="md">
          <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">Character options</Text>
        </HStack>

        <VStack space="sm">
          <Pressable onPress={() => setCharacter('')}>
            {({pressed}) => (
              <Box
                className={`
                      border rounded-lg p-3
                      ${pressed ? 'opacity-80' : 'opacity-100'}
                      ${noneSelected ? 'border-blue-500 bg-blue-500 dark:bg-blue-900' : 'border-gray-200 dark:border-gray-700'}
                    `}>
                <Box
                  className={`
                            bg-white dark:bg-gray-800
                            border border-gray-200 dark:border-gray-700
                            rounded-lg p-4
                        `}>
                  <VStack space="sm">
                    <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">None</Text>
                  </VStack>
                </Box>
              </Box>
            )}
          </Pressable>
          {characters.map(({id, name}) => {
            const isSelected = id === selectedCharacter

            return (
              <Pressable key={id} onPress={() => setCharacter(id)}>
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
                        <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">{name}</Text>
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
