import {IFeatureChoice} from '@/models/databaseTypes'
import React, {useState} from 'react'
import {Box} from '../ui/box'
import {VStack} from '../ui/vstack'
import {FeatureChoiceMultiSelect} from './featureChoiceMultiSelect'

export type FeatureChoicesFormData = Record<string, string[]>
// key = featureChoice.id, value = array of selected featureIds

type FeatureChoicesFormProps = {
  featureChoices: IFeatureChoice[]
  initialValues?: FeatureChoicesFormData
  onChange?: (selected: FeatureChoicesFormData) => void
  isLoading?: boolean
}

export function FeatureChoicesForm({
  featureChoices,
  initialValues = {},
  onChange,
  isLoading = false,
}: FeatureChoicesFormProps) {
  const [selectedData, setSelectedData] = useState<FeatureChoicesFormData>(initialValues)

  const handleChoiceChange = (choiceId: string, selected: string[]) => {
    const newData = {...selectedData, [choiceId]: selected}
    setSelectedData(newData)
    onChange?.(newData)
  }

  return (
    <VStack space="lg">
      {featureChoices.map(choice => (
        <Box key={choice.id}>
          <FeatureChoiceMultiSelect
            featureChoice={choice}
            selectedValues={selectedData[choice.id] ?? []}
            onChange={selected => handleChoiceChange(choice.id, selected)}
            isLoading={isLoading}
          />
        </Box>
      ))}
    </VStack>
  )
}
