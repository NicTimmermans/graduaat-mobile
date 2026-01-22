import React, {useState} from 'react'

import {IGenericEntity} from '@/models/databaseTypes'
import {ScrollView} from 'react-native'
import {Box} from '../ui/box'
import {Button, ButtonText} from '../ui/button'
import {FormControl, FormControlErrorText, FormControlLabel, FormControlLabelText} from '../ui/form-control'
import {HStack} from '../ui/hstack'
import {Input, InputField} from '../ui/input'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'
import {RaceSelect} from './raceSelect'

export type CharacterFormData = {
  name: string
  description: string
  level: number
  experience: number
  hitPoints: number
  armorClass: number
  strength: number
  dexterity: number
  constitution: number
  intelligence: number
  wisdom: number
  charisma: number
  raceId?: string | null
}

type CharacterFormProps = {
  initialValues?: CharacterFormData
  races: IGenericEntity[]
  onSubmit: (data: CharacterFormData) => void
  onCancel: () => void
  isLoading?: boolean
}

export function CharacterForm({
  initialValues = undefined,
  races,
  onSubmit,
  onCancel,
  isLoading = false,
}: CharacterFormProps) {
  const [form, setForm] = useState<CharacterFormData>({
    name: initialValues?.name || '',
    description: initialValues?.description || '',
    level: initialValues?.level || 0,
    experience: initialValues?.experience || 0,
    hitPoints: initialValues?.hitPoints || 0,
    armorClass: initialValues?.armorClass || 10,
    strength: initialValues?.strength || 10,
    dexterity: initialValues?.dexterity || 10,
    constitution: initialValues?.constitution || 10,
    intelligence: initialValues?.intelligence || 10,
    wisdom: initialValues?.wisdom || 10,
    charisma: initialValues?.charisma || 10,
    raceId: initialValues?.raceId || races[0].id,
  })

  const update = <K extends keyof CharacterFormData>(key: K, value: CharacterFormData[K]) => {
    setForm(prev => ({...prev, [key]: value}))
  }

  const isNameInvalid = form.name.trim().length < 3 || form.name.trim().length > 255
  const isDesriptionInvalid = form.description.trim().length < 10 || form.description.trim().length > 1000
  const isExperienceInvalid = form.experience < 0
  const isHitPointsInvalid = form.hitPoints < 0
  const isArmorClassInvalid = form.armorClass < 0 || form.armorClass > 30
  const isStrengthInvalid = form.strength < 1 || form.strength > 30
  const isDexterityInvalid = form.dexterity < 1 || form.dexterity > 30
  const isConstitutionInvalid = form.constitution < 1 || form.constitution > 30
  const isIntelligenceInvalid = form.intelligence < 1 || form.intelligence > 30
  const isWisdomInvalid = form.wisdom < 1 || form.wisdom > 30
  const isCharismaInvalid = form.charisma < 1 || form.charisma > 30
  const areStatsInvalid =
    isStrengthInvalid ||
    isDexterityInvalid ||
    isConstitutionInvalid ||
    isIntelligenceInvalid ||
    isWisdomInvalid ||
    isCharismaInvalid

  const isFormInvalid =
    isNameInvalid ||
    isDesriptionInvalid ||
    isExperienceInvalid ||
    isHitPointsInvalid ||
    isArmorClassInvalid ||
    areStatsInvalid

  const selectedRaceLabel = form.raceId ? races.find(r => r.id === form.raceId)?.name : 'None'

  return (
    <ScrollView>
      <Box className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <VStack space="lg">
          <Text className="text-xl font-bold">{initialValues ? 'Edit Character' : 'Create Character'}</Text>
          <HStack space="md">
            <Button variant="outline" onPress={onCancel}>
              <ButtonText>Cancel</ButtonText>
            </Button>

            <Button isDisabled={isLoading || isFormInvalid} onPress={() => onSubmit(form)}>
              <ButtonText>
                {isLoading ? 'Saving...' : initialValues ? 'Update Character' : 'Create Character'}
              </ButtonText>
            </Button>
          </HStack>

          <FormControl isInvalid={isNameInvalid}>
            <FormControlLabel>
              <FormControlLabelText>Name</FormControlLabelText>
            </FormControlLabel>
            <Input>
              <InputField value={form.name} onChangeText={v => update('name', v)} />
            </Input>
            {isNameInvalid && <FormControlErrorText>Name must be between 3 and 255 characters</FormControlErrorText>}
          </FormControl>

          <FormControl isInvalid={isDesriptionInvalid}>
            <FormControlLabel>
              <FormControlLabelText>Description</FormControlLabelText>
            </FormControlLabel>
            <Input>
              <InputField multiline value={form.description} onChangeText={v => update('description', v)} />
            </Input>
            {isDesriptionInvalid && (
              <FormControlErrorText>Description must be between 10 and 1000 characters</FormControlErrorText>
            )}
          </FormControl>

          <HStack space="md">
            <FormControl isInvalid={isExperienceInvalid}>
              <FormControlLabel>
                <FormControlLabelText> Experience </FormControlLabelText>
              </FormControlLabel>
              <Input>
                <InputField
                  keyboardType="numeric"
                  value={String(form.experience)}
                  onChangeText={v => update('experience', Number(v) || 0)}
                />
              </Input>
            </FormControl>

            <FormControl isInvalid={isHitPointsInvalid}>
              <FormControlLabel>
                <FormControlLabelText> Hit Points </FormControlLabelText>
              </FormControlLabel>
              <Input>
                <InputField
                  keyboardType="numeric"
                  value={String(form.hitPoints)}
                  onChangeText={v => update('hitPoints', Number(v) || 0)}
                />
              </Input>
            </FormControl>
            <FormControl isInvalid={isArmorClassInvalid}>
              <FormControlLabel>
                <FormControlLabelText> Armor Class </FormControlLabelText>
              </FormControlLabel>
              <Input>
                <InputField
                  keyboardType="numeric"
                  value={String(form.armorClass)}
                  onChangeText={v => update('armorClass', Number(v) || 0)}
                />
              </Input>
            </FormControl>
          </HStack>

          {isExperienceInvalid && (
            <Text className="text-sm text-red-600 dark:text-red-400">Experience must be larger than 0</Text>
          )}
          {isHitPointsInvalid && (
            <Text className="text-sm text-red-600 dark:text-red-400">Hit Points must be larger than 0</Text>
          )}
          {isArmorClassInvalid && (
            <Text className="text-sm text-red-600 dark:text-red-400">Armor Class must be between 0 and 30</Text>
          )}

          <Text className="font-semibold">Ability Scores</Text>

          <HStack space="md">
            {(
              [
                ['strength', 'STR'],
                ['dexterity', 'DEX'],
                ['constitution', 'CON'],
                ['intelligence', 'INT'],
                ['wisdom', 'WIS'],
                ['charisma', 'CHA'],
              ] as const
            ).map(([key, label]) => (
              <Box key={key} className="w-[10%]">
                <FormControl isInvalid={areStatsInvalid}>
                  <FormControlLabel>
                    <FormControlLabelText>{label}</FormControlLabelText>
                  </FormControlLabel>
                  <Input>
                    <InputField
                      keyboardType="numeric"
                      value={String(form[key])}
                      onChangeText={v => update(key, Number(v) || 0)}
                    />
                  </Input>
                </FormControl>
              </Box>
            ))}
          </HStack>

          {areStatsInvalid && (
            <Text className="text-sm text-red-600 dark:text-red-400">Stats must be between 1 and 30</Text>
          )}

          <FormControl>
            <FormControlLabel>
              <FormControlLabelText>Race: {selectedRaceLabel}</FormControlLabelText>
            </FormControlLabel>
            <Text></Text>
            <RaceSelect
              races={races}
              onChange={selected => update('raceId', selected)}
              selectedValue={form.raceId ?? undefined}
            />
          </FormControl>
        </VStack>
      </Box>
    </ScrollView>
  )
}
