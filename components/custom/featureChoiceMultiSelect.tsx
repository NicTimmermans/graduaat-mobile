import {IFeatureChoice} from '@/models/databaseTypes'
import React, {useState} from 'react'
import {Pressable} from 'react-native'
import {Box} from '../ui/box'
import {HStack} from '../ui/hstack'
import {CheckIcon, Icon} from '../ui/icon'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'
import {FeatureCard} from './featureCard'

type FeatureChoiceMultiSelectProps = {
  featureChoice: IFeatureChoice
  selectedValues?: string[]
  onChange?: (selected: string[]) => void
  isLoading?: boolean
}

export function FeatureChoiceMultiSelect({
  featureChoice,
  selectedValues = [],
  onChange,
  isLoading = false,
}: FeatureChoiceMultiSelectProps) {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(selectedValues)

  const toggleFeature = (featureId: string) => {
    let newSelected: string[]

    if (selectedFeatures.includes(featureId)) {
      newSelected = selectedFeatures.filter(id => id !== featureId)
    } else {
      if (selectedFeatures.length >= featureChoice.numberOfChoices) return
      newSelected = [...selectedFeatures, featureId]
    }

    setSelectedFeatures(newSelected)
    onChange?.(newSelected)
  }

  return (
    <Box className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      <VStack space="md">
        <HStack space="md">
          <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{featureChoice.name} </Text>
          <Text className="text-md font-normal text-gray-500 dark:text-gray-400">
            {selectedFeatures.length} / {featureChoice.numberOfChoices}
          </Text>
          {selectedFeatures.length === featureChoice.numberOfChoices && <Icon as={CheckIcon} size="md" />}
        </HStack>

        <VStack space="sm">
          {featureChoice.featureChoiceOptions.map(({featureId, feature}) => {
            const isSelected = selectedFeatures.includes(featureId)
            const disabled = isLoading && !isSelected && selectedFeatures.length >= featureChoice.numberOfChoices

            return (
              <Pressable key={featureId} onPress={() => toggleFeature(featureId)} disabled={disabled}>
                {({pressed}) => (
                  <Box
                    className={`
                      border rounded-lg p-3
                      ${pressed ? 'opacity-80' : 'opacity-100'}
                      ${isSelected ? 'border-blue-500 bg-blue-500 dark:bg-blue-900' : 'border-gray-200 dark:border-gray-700'}
                      ${disabled ? 'opacity-40' : ''}
                    `}>
                    <FeatureCard feature={feature} />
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
