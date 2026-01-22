import {IAppointment} from '@/models/databaseTypes'
import React from 'react'
import {Box} from '../ui/box'
import {Button} from '../ui/button'
import {HStack} from '../ui/hstack'
import {EditIcon, Icon, TrashIcon} from '../ui/icon'
import {Text} from '../ui/text'
import {VStack} from '../ui/vstack'

type AppointmentCardProps = {
  appointment: IAppointment
  onEdit: () => void
  onDelete: () => void
}

function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

export function AppointmentCard({appointment, onEdit, onDelete}: AppointmentCardProps) {
  return (
    <Box
      className={`
            bg-white dark:bg-gray-800
            border border-gray-200 dark:border-gray-700
            rounded-lg p-4
          `}>
      <HStack space="xl" className="justify-between">
        <VStack space="sm">
          <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">{appointment.title}</Text>

          <Text className="text-sm text-gray-500 dark:text-gray-400">{formatDateTime(new Date(appointment.date))}</Text>

          <Text className="text-sm text-gray-700 dark:text-gray-300">{appointment.description}</Text>

          {appointment.character ? (
            <HStack className="pt-2">
              <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">Character:</Text>
              <Text className="text-sm font-semibold text-gray-900 dark:text-gray-100 ml-1">
                {appointment.character?.name}
              </Text>
            </HStack>
          ) : null}
        </VStack>
        <VStack className="justify-between">
          <Button variant="link" onPress={() => onEdit()}>
            <Icon as={EditIcon} size="xl" />
          </Button>
          <Button variant="link" onPress={() => onDelete()}>
            <Icon as={TrashIcon} size="xl" />
          </Button>
        </VStack>
      </HStack>
    </Box>
  )
}
