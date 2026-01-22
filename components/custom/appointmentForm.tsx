import DateTimePicker from '@react-native-community/datetimepicker'
import React, {useState} from 'react'
import {Platform, ScrollView} from 'react-native'

import {IAppointment, ICharacter} from '@/models/databaseTypes'
import {Box} from '../ui/box'
import {Button, ButtonText} from '../ui/button'
import {FormControl, FormControlErrorText, FormControlLabel, FormControlLabelText} from '../ui/form-control'
import {HStack} from '../ui/hstack'
import {Input, InputField} from '../ui/input'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'
import {CharacterSelect} from './characterSelect'

export type AppointmentFormData = {
  title: string
  description: string
  date: Date
  characterId?: string | null
}

type AppointmentFormProps = {
  initialValues?: IAppointment
  characters: ICharacter[]
  onSubmit: (data: AppointmentFormData) => void
  onCancel: () => void
  isLoading?: boolean
}
export function AppointmentForm({
  initialValues = undefined,
  characters,
  onSubmit,
  onCancel,
  isLoading = false,
}: AppointmentFormProps) {
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [showTimePicker, setShowTimePicker] = useState(false)
  const [form, setForm] = useState<AppointmentFormData>({
    title: initialValues?.title || '',
    description: initialValues?.description || '',
    date: initialValues?.date || new Date(),
    characterId: initialValues?.characterId || '',
  })

  const update = <K extends keyof AppointmentFormData>(key: K, value: AppointmentFormData[K]) => {
    setForm(prev => ({...prev, [key]: value}))
  }

  const isTitleInvalid = form.title.trim().length <= 0
  const isDesriptionInvalid = form.description.trim().length <= 0

  const isFormInvalid = isTitleInvalid || isDesriptionInvalid

  const selectedCharacterLabel = form.characterId != '' ? characters.find(c => c.id === form.characterId)?.name : 'None'

  return (
    <ScrollView>
      <Box className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <VStack space="lg">
          <Text className="text-xl font-bold">{initialValues ? 'Edit Appointment' : 'Create Appointment '}</Text>
          <HStack space="md">
            <Button variant="outline" onPress={onCancel}>
              <ButtonText>Cancel</ButtonText>
            </Button>
            <Button isDisabled={isLoading || isFormInvalid} onPress={() => onSubmit(form)}>
              <ButtonText>
                {isLoading ? 'Saving...' : initialValues ? 'Update Appointment' : 'Create appointment'}
              </ButtonText>
            </Button>
          </HStack>

          <FormControl isInvalid={isTitleInvalid}>
            <FormControlLabel>
              <FormControlLabelText>Title</FormControlLabelText>
            </FormControlLabel>
            <Input>
              <InputField value={form.title} onChangeText={v => update('title', v)} />
            </Input>
            {isTitleInvalid && <FormControlErrorText>Title is required</FormControlErrorText>}
          </FormControl>

          <FormControl isInvalid={isDesriptionInvalid}>
            <FormControlLabel>
              <FormControlLabelText>Description</FormControlLabelText>
            </FormControlLabel>
            <Input>
              <InputField multiline value={form.description} onChangeText={v => update('description', v)} />
            </Input>
            {isDesriptionInvalid && <FormControlErrorText>Description is required</FormControlErrorText>}
          </FormControl>

          <FormControl>
            <FormControlLabel>
              <FormControlLabelText>Date & Time</FormControlLabelText>
            </FormControlLabel>

            <VStack space="md">
              <Text>{form.date.toLocaleString()}</Text>
              <Button variant="outline" onPress={() => setShowDatePicker(true)}>
                <ButtonText>Date</ButtonText>
              </Button>
              <Button variant="outline" onPress={() => setShowTimePicker(true)}>
                <ButtonText>Time</ButtonText>
              </Button>
            </VStack>

            {showDatePicker && (
              <DateTimePicker
                value={form.date}
                mode="date"
                display={Platform.OS === 'ios' ? 'inline' : 'default'}
                onChange={(_, selectedDate) => {
                  setShowDatePicker(false)
                  if (selectedDate) update('date', selectedDate)
                }}
                minimumDate={new Date()}
              />
            )}
            {showTimePicker && (
              <DateTimePicker
                value={form.date}
                mode="time"
                display={Platform.OS === 'ios' ? 'inline' : 'default'}
                onChange={(_, selectedDate) => {
                  setShowTimePicker(false)
                  if (selectedDate) update('date', selectedDate)
                }}
                minimumDate={new Date()}
              />
            )}
          </FormControl>

          <FormControl>
            <FormControlLabel>
              <FormControlLabelText>Character: {selectedCharacterLabel}</FormControlLabelText>
            </FormControlLabel>

            <CharacterSelect
              characters={characters}
              onChange={selected => update('characterId', selected)}
              selectedValue={form.characterId ?? undefined}
            />
          </FormControl>
        </VStack>
      </Box>
    </ScrollView>
  )
}
