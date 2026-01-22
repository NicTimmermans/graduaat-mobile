import {
  useAppointments,
  useCharacters,
  useCreateAppointment,
  useDeleteAppointment,
  useUpdateAppointment,
} from '@/api/vercel'
import {AppointmentForm, AppointmentFormData} from '@/components/custom/appointmentForm'
import {AppointmentCard} from '@/components/custom/appointmentsCard'
import {Box} from '@/components/ui/box'
import {Button, ButtonText} from '@/components/ui/button'
import {HStack} from '@/components/ui/hstack'
import {Icon, MoonIcon, SettingsIcon} from '@/components/ui/icon'
import {Text} from '@/components/ui/text'
import {VStack} from '@/components/ui/vstack'
import {useAuth} from '@/context/authContext'
import {IAppointment} from '@/models/databaseTypes'
import {LegendList} from '@legendapp/list'
import {Redirect, useRouter} from 'expo-router'
import React, {FunctionComponent, useState} from 'react'
import {Modal} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'

const CalendarPage: FunctionComponent = () => {
  const router = useRouter()

  const {logout, isAuthenticated, authChecked} = useAuth()
  const {data: characters, isLoading: charactersLoading} = useCharacters()
  const {data: appointments, isLoading: appointmentsLoading} = useAppointments()
  const {mutate: createAppointment, isPending: createAppointmentPending} = useCreateAppointment()
  const {mutate: updateAppointment, isPending: updateAppointmentPending} = useUpdateAppointment()
  const {mutate: deleteAppointment} = useDeleteAppointment()

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editAppointment, setEditAppointment] = useState<IAppointment | undefined>(undefined)

  const handleCreateAppointment = (data: AppointmentFormData) => {
    try {
      createAppointment(data, {
        onSuccess: () => {
          setShowCreateModal(false)
        },
      })
    } catch (err) {}
  }
  const handleEditAppointment = (data: AppointmentFormData) => {
    try {
      if (!editAppointment) throw new Error('No apppointment found to update')

      updateAppointment(
        {appointmentId: editAppointment.id, input: data},
        {
          onSuccess: () => {
            setShowEditModal(false)
          },
        },
      )
    } catch (err) {}
  }
  const handleEditPress = (appointment: IAppointment) => {
    setEditAppointment(appointment)
    setShowEditModal(true)
  }
  const handleDeletePress = (appointmentId: string) => {
    try {
      deleteAppointment(appointmentId)
    } catch (err) {}
  }

  if (!authChecked || charactersLoading || appointmentsLoading) {
    return (
      <SafeAreaView style={{flex: 1}}>
        <Box className="items-center p-6">
          <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Loading...</Text>
        </Box>
      </SafeAreaView>
    )
  }
  if (!isAuthenticated) {
    return <Redirect href="/login" />
  }

  return (
    <SafeAreaView style={{flex: 1}}>
      <Box className="flex-1 bg-white dark:bg-gray-900">
        <HStack className="items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <VStack space="md">
            <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Calendar</Text>

            <Text className="text-lg text-gray-900 dark:text-gray-100">Planend: {appointments?.length}</Text>
          </VStack>

          <Button onPress={() => setShowCreateModal(true)}>
            <ButtonText>New appointment</ButtonText>
          </Button>
          <VStack space="lg" className="items-start">
            <Button variant="link" onPress={() => logout()}>
              <Icon as={SettingsIcon} size="xl" />
              <ButtonText>logout</ButtonText>
            </Button>
            <Button variant="link" onPress={() => router.push('/characters')}>
              <Icon as={MoonIcon} size="xl" />
              <ButtonText>Characters</ButtonText>
            </Button>
          </VStack>
        </HStack>

        <LegendList
          data={appointments || []}
          keyExtractor={item => item.id}
          contentContainerStyle={{padding: 16}}
          ItemSeparatorComponent={() => <Box className="h-4" />}
          renderItem={({item}) => (
            <AppointmentCard
              appointment={item}
              onEdit={() => handleEditPress(item)}
              onDelete={() => handleDeletePress(item.id)}
            />
          )}
          ListEmptyComponent={
            <Box className="items-center pt-20">
              <Text className="text-gray-500">No appointments yet. Create one!</Text>
            </Box>
          }
        />

        {showCreateModal && (
          <Modal>
            <SafeAreaView>
              <AppointmentForm
                characters={characters || []}
                onCancel={() => setShowCreateModal(false)}
                onSubmit={data => {
                  handleCreateAppointment(data)
                }}
                isLoading={createAppointmentPending}
              />
            </SafeAreaView>
          </Modal>
        )}

        {showEditModal && (
          <Modal>
            <SafeAreaView>
              <AppointmentForm
                initialValues={editAppointment}
                characters={characters || []}
                onCancel={() => setShowEditModal(false)}
                onSubmit={data => {
                  handleEditAppointment(data)
                }}
                isLoading={updateAppointmentPending}
              />
            </SafeAreaView>
          </Modal>
        )}
      </Box>
    </SafeAreaView>
  )
}

export default CalendarPage
