import {ISpell} from '@/models/databaseTypes'
import React from 'react'
import {Badge, BadgeText} from '../ui/badge'
import {Box} from '../ui/box'
import {HStack} from '../ui/hstack'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'

type SpellCardProps = {
  spell: ISpell
}

export function SpellCard({spell}: SpellCardProps) {
  return (
    <Box
      className={`
            bg-white dark:bg-gray-800
            border border-gray-200 dark:border-gray-700
            rounded-lg p-4
          `}>
      <VStack space="sm">
        <HStack space="sm">
          <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{spell.name}</Text>
          <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
            <BadgeText>{spell.actionEconomy}</BadgeText>
          </Badge>
          <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
            <BadgeText>{spell.magicSchool}</BadgeText>
          </Badge>
        </HStack>
        <Text className="text-sm text-gray-500 dark:text-gray-400">Level {spell.spellLevel}</Text>
        <Text className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{spell.description}</Text>
      </VStack>
    </Box>
  )
}
