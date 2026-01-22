import {ICharacter} from '@/models/databaseTypes'
import React from 'react'
import {Badge, BadgeText} from '../ui/badge'
import {Box} from '../ui/box'
import {HStack} from '../ui/hstack'
import {BellIcon, Icon, StarIcon, SunIcon} from '../ui/icon'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'

type CharacterStatsCardProps = {
  character: ICharacter
}

export function CharacterStatsCard({character}: CharacterStatsCardProps) {
  return (
    <Box className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      <VStack space="sm">
        <Text className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">Ability Scores</Text>
        <Box className="items-center">
          <HStack space="md">
            <Box className="w-[30%] bg-gray-100 dark:bg-gray-700 rounded-lg p-2 mb-2 items-center">
              <Icon as={SunIcon} size="md" />
              <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                <BadgeText>HP</BadgeText>
              </Badge>
              <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{character.hitPoints}</Text>
            </Box>
            <Box className="w-[30%] bg-gray-100 dark:bg-gray-700 rounded-lg p-2 mb-2 items-center">
              <Icon as={BellIcon} size="md" />
              <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                <BadgeText>AC</BadgeText>
              </Badge>
              <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{character.armorClass}</Text>
            </Box>
            <Box className="w-[30%] bg-gray-100 dark:bg-gray-700 rounded-lg p-2 mb-2 items-center">
              <Icon as={StarIcon} size="md" />
              <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                <BadgeText>EXP</BadgeText>
              </Badge>
              <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{character.experience}</Text>
            </Box>
          </HStack>
        </Box>
      </VStack>
    </Box>
  )
}
