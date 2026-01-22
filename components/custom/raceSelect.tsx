import {IGenericEntity} from '@/models/databaseTypes'
import React, {useState} from 'react'
import {Pressable} from 'react-native'
import {Box} from '../ui/box'
import {HStack} from '../ui/hstack'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'

type RaceSelectProps = {
  races: IGenericEntity[]
  selectedValue?: string
  onChange?: (selected: string) => void
}

export function RaceSelect({races, selectedValue, onChange}: RaceSelectProps) {
  const [selectedRace, setSelectedRace] = useState<string>(selectedValue ?? races[0].id)

  const setRace = (raceId: string) => {
    setSelectedRace(raceId)
    onChange?.(raceId)
  }

  return (
    <Box className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      <VStack space="md">
        <HStack space="md">
          <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">Race options</Text>
        </HStack>

        <VStack space="sm">
          {races.map(({id, name, description}) => {
            const isSelected = id === selectedRace

            return (
              <Pressable key={id} onPress={() => setRace(id)}>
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
                        <Text className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{description}</Text>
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
