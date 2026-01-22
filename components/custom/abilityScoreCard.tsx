import {ICharacter} from '@/models/databaseTypes'
import React from 'react'
import {Badge, BadgeText} from '../ui/badge'
import {Box} from '../ui/box'
import {HStack} from '../ui/hstack'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'

type AbilityScoresCardProps = {
  character: ICharacter
}

function getModifier(score: number) {
  const mod = Math.floor((score - 10) / 2)
  return mod > 0 ? `+${mod}` : `${mod}`
}

export function AbilityScoresCard({character}: AbilityScoresCardProps) {
  return (
    <Box className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      <VStack space="sm">
        <Text className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">Ability Scores</Text>
        <Box className="items-center">
          <HStack space="md">
            <Box className="w-[15%] bg-gray-100 dark:bg-gray-700 rounded-lg p-2 mb-2 items-center">
              <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                <BadgeText>STR</BadgeText>
              </Badge>
              <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{character.strength}</Text>
              <Text className={`text-sm font-medium text-gray-900 dark:text-gray-100"`}>
                {getModifier(character.strength)}
              </Text>
            </Box>
            <Box className="w-[15%] bg-gray-100 dark:bg-gray-700 rounded-lg p-2 mb-2 items-center">
              <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                <BadgeText>DEX</BadgeText>
              </Badge>
              <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{character.dexterity}</Text>
              <Text className={`text-sm font-medium text-gray-900 dark:text-gray-100"`}>
                {getModifier(character.dexterity)}
              </Text>
            </Box>
            <Box className="w-[15%] bg-gray-100 dark:bg-gray-700 rounded-lg p-2 mb-2 items-center">
              <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                <BadgeText>CON</BadgeText>
              </Badge>
              <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{character.constitution}</Text>
              <Text className={`text-sm font-medium text-gray-900 dark:text-gray-100"`}>
                {getModifier(character.constitution)}
              </Text>
            </Box>
            <Box className="w-[15%] bg-gray-100 dark:bg-gray-700 rounded-lg p-2 mb-2 items-center">
              <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                <BadgeText>INT</BadgeText>
              </Badge>
              <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{character.intelligence}</Text>
              <Text className={`text-sm font-medium text-gray-900 dark:text-gray-100"`}>
                {getModifier(character.intelligence)}
              </Text>
            </Box>
            <Box className="w-[15%] bg-gray-100 dark:bg-gray-700 rounded-lg p-2 mb-2 items-center">
              <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                <BadgeText>WIS</BadgeText>
              </Badge>
              <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{character.wisdom}</Text>
              <Text className={`text-sm font-medium text-gray-900 dark:text-gray-100"`}>
                {getModifier(character.wisdom)}
              </Text>
            </Box>
            <Box className="w-[15%] bg-gray-100 dark:bg-gray-700 rounded-lg p-2 mb-2 items-center">
              <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                <BadgeText>CHA</BadgeText>
              </Badge>
              <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{character.charisma}</Text>
              <Text className={`text-sm font-medium text-gray-900 dark:text-gray-100"`}>
                {getModifier(character.charisma)}
              </Text>
            </Box>
          </HStack>
        </Box>
      </VStack>
    </Box>
  )
}
