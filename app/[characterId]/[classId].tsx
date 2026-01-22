import {useCharacterDetails, useSubClasses, useUpdateCharacterClassesAndFeatureDecisions} from '@/api/vercel'
import {ClassSelect} from '@/components/custom/classSelect'
import {Box} from '@/components/ui/box'
import {Button, ButtonText} from '@/components/ui/button'
import {HStack} from '@/components/ui/hstack'
import {Text} from '@/components/ui/text'
import {VStack} from '@/components/ui/vstack'
import {useAuth} from '@/context/authContext'
import {ICharacterClassesAndFeatureDecisions, IDndClass} from '@/models/databaseTypes'
import {useQueryClient} from '@tanstack/react-query'
import {Redirect, useLocalSearchParams, useRouter} from 'expo-router'
import React, {FunctionComponent, useContext} from 'react'
import {ScrollView} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import {CharacterContext} from '../_layout'

const SubClassPage: FunctionComponent = () => {
  const router = useRouter()
  const queryClient = useQueryClient()
  const {characterId} = useLocalSearchParams<{characterId: string}>()
  const {classId} = useLocalSearchParams<{classId: string}>()

  const {currentCharacter} = useContext(CharacterContext)

  const {isAuthenticated, authChecked} = useAuth()
  const {data: subClasses, isLoading: subClassesLoading} = useSubClasses(classId)
  const {data: character, isLoading: characterLoading} = useCharacterDetails(characterId, currentCharacter?.level || 0)
  const {mutate: updateCharacter, isPending: updateCharacterPending} = useUpdateCharacterClassesAndFeatureDecisions()

  if (!authChecked || subClassesLoading || characterLoading) {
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
  if (!currentCharacter || !subClasses || !character) {
    return <Redirect href="/characters" />
  }

  const handleSetClasses = (cls: IDndClass) => {
    let classIds = character.characterClasses.map(cc => cc.class.id)
    classIds = [...classIds, cls.id]
    const featureIds = character.featureDecisions.map(fd => fd.feature.id)
    const input: ICharacterClassesAndFeatureDecisions = {
      classIds,
      featureIds,
    }
    updateCharacter(
      {characterId, input},
      {
        onSuccess: () => {
          handleSuccess()
        },
      },
    )
  }

  const handleSuccess = () => {
    queryClient.invalidateQueries({queryKey: [`details_character${characterId}_level${currentCharacter.level}`]})
    router.push(`/characters`)
  }

  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView>
        <VStack space="md">
          <Box className="flex-1 bg-white dark:bg-gray-900">
            <HStack className="items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
              <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Choose a class</Text>
              <Button onPress={() => router.push(`/${characterId}`)} disabled={updateCharacterPending}>
                <ButtonText>Cancel</ButtonText>
              </Button>
            </HStack>
          </Box>
          <ClassSelect classes={subClasses} onSubmit={handleSetClasses} isLoading={updateCharacterPending} />
        </VStack>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SubClassPage
