import {ICharacter} from '@/models/databaseTypes'
import React from 'react'
import {Box} from '../ui/box'
import {HStack} from '../ui/hstack'
import {Pressable} from '../ui/pressable'
import {Text} from '../ui/text'

type CharacterCardProps = {
  character: ICharacter
  onPress?: () => void
}

export function CharacterCard({character, onPress}: CharacterCardProps) {
  const classes = character.characterClasses.map(c => c.class.name)
  return (
    <Pressable onPress={onPress}>
      <Box
        className={`
            bg-white dark:bg-gray-800
            border border-gray-200 dark:border-gray-700
            rounded-lg p-4
          `}>
        <HStack space="md" className="mb-2 items-center">
          <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{character.name}</Text>
          <Text className="text-md text-gray-900 dark:text-gray-100">Level {character.level}</Text>
          <Text className="text-md text-gray-900 dark:text-gray-100">{classes.join(' / ')}</Text>
        </HStack>
      </Box>
    </Pressable>
  )
}
