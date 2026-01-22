import {IFeature} from '@/models/databaseTypes'
import React from 'react'
import {Badge, BadgeText} from '../ui/badge'
import {Box} from '../ui/box'
import {HStack} from '../ui/hstack'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'

type FeatureCardProps = {
  feature: IFeature
}

export function FeatureCard({feature}: FeatureCardProps) {
  return (
    <Box
      className={`
            bg-white dark:bg-gray-800
            border border-gray-200 dark:border-gray-700
            rounded-lg p-4
          `}>
      <VStack space="sm">
        <HStack space="sm">
          <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">{feature.name}</Text>
          <Badge className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
            <BadgeText>{feature.actionEconomy}</BadgeText>
          </Badge>
        </HStack>
        <Text className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{feature.description}</Text>
      </VStack>
    </Box>
  )
}
