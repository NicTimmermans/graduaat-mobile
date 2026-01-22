import {useCharacters, useCreateCharacter, useDeleteCharacter, useRaces} from '@/api/vercel'
import {CharacterCard} from '@/components/custom/characterCard'
import {CharacterForm, CharacterFormData} from '@/components/custom/characterForm'
import SwipeableListItem from '@/components/custom/swipableListItem'
import {Box} from '@/components/ui/box'
import {Button, ButtonText} from '@/components/ui/button'
import {HStack} from '@/components/ui/hstack'
import {CalendarDaysIcon, Icon, SettingsIcon} from '@/components/ui/icon'
import {Text} from '@/components/ui/text'
import {VStack} from '@/components/ui/vstack'
import {useAuth} from '@/context/authContext'
import {ICharacter} from '@/models/databaseTypes'
import {LegendList} from '@legendapp/list'
import {Redirect, useRouter} from 'expo-router'
import React, {FunctionComponent, useContext, useState} from 'react'
import {Modal} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import {CharacterContext} from '../_layout'

const CharactersPage: FunctionComponent = () => {
  const router = useRouter()
  const {changeCurrentCharacter} = useContext(CharacterContext)
  const {logout, isAuthenticated, authChecked} = useAuth()
  const {data: characters, isLoading: charactersLoading} = useCharacters()
  const {data: races, isLoading: racesLoading} = useRaces()
  const {mutate: createCharacter, isPending: createCracterPending} = useCreateCharacter()
  const {mutate: deleteCharacter} = useDeleteCharacter()

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)

  const handleCharacterCardPress = (item: ICharacter) => {
    changeCurrentCharacter(item)
    router.push(`/${item.id}`)
  }

  const handleCreateCharacter = (data: CharacterFormData) => {
    try {
      createCharacter(data, {
        onSuccess: () => {
          setShowCreateModal(false)
        },
      })
    } catch (err) {}
  }
  const handleDeleteCharacter = (characterId: string) => {
    try {
      deleteCharacter(characterId, {})
    } catch (err) {}
  }

  if (!authChecked || charactersLoading || racesLoading) {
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
          <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Characters</Text>

          <Button onPress={() => setShowCreateModal(true)}>
            <ButtonText>New character</ButtonText>
          </Button>
          <VStack space="lg" className="items-start">
            <Button variant="link" onPress={() => logout()}>
              <Icon as={SettingsIcon} size="xl" />
              <ButtonText>Logout</ButtonText>
            </Button>
            <Button variant="link" onPress={() => router.push('/calendar')}>
              <Icon as={CalendarDaysIcon} size="xl" />
              <ButtonText>Calendar</ButtonText>
            </Button>
          </VStack>
        </HStack>

        <LegendList
          data={characters || []}
          keyExtractor={item => item.id}
          contentContainerStyle={{padding: 16}}
          ItemSeparatorComponent={() => <Box className="h-3" />}
          renderItem={({item}) => (
            <SwipeableListItem onSwipeSucces={() => handleDeleteCharacter(item.id)}>
              <CharacterCard character={item} onPress={() => handleCharacterCardPress(item)} />
            </SwipeableListItem>
          )}
          ListEmptyComponent={
            <Box className="items-center pt-20">
              <Text className="text-gray-500">No characters yet. Create one!</Text>
            </Box>
          }
        />

        {showCreateModal && (
          <Modal>
            <SafeAreaView>
              <CharacterForm
                races={races || []}
                onCancel={() => setShowCreateModal(false)}
                onSubmit={data => {
                  handleCreateCharacter(data)
                }}
                isLoading={createCracterPending}
              />
            </SafeAreaView>
          </Modal>
        )}

        {showEditModal && (
          <Modal>
            <SafeAreaView>
              <CharacterForm
                races={races || []}
                onCancel={() => setShowEditModal(false)}
                onSubmit={data => {
                  console.log('Edit character:', data)
                  setShowEditModal(false)
                }}
              />
            </SafeAreaView>
          </Modal>
        )}
      </Box>
    </SafeAreaView>
  )
}

export default CharactersPage
