import {useCharacterDetails, useRaces, useUpdateCharacter} from '@/api/vercel'
import {AbilityScoresCard} from '@/components/custom/abilityScoreCard'
import {CharacterForm, CharacterFormData} from '@/components/custom/characterForm'
import {CharacterStatsCard} from '@/components/custom/characterStatsCard'
import {FeatureCard} from '@/components/custom/featureCard'
import {SpellCard} from '@/components/custom/spellCard'
import {TabKey, TabSelect} from '@/components/custom/tabSelect'
import {Box} from '@/components/ui/box'
import {Button, ButtonText} from '@/components/ui/button'
import {HStack} from '@/components/ui/hstack'
import {ArrowLeftIcon, EditIcon, Icon, SettingsIcon} from '@/components/ui/icon'
import {Text} from '@/components/ui/text'
import {VStack} from '@/components/ui/vstack'
import {useAuth} from '@/context/authContext'
import {IFeature, ISpell} from '@/models/databaseTypes'
import {LegendList} from '@legendapp/list'
import {Redirect, useLocalSearchParams, useRouter} from 'expo-router'
import React, {FunctionComponent, useContext, useState} from 'react'
import {Modal, ScrollView} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import {CharacterContext} from '../_layout'

const DetailPage: FunctionComponent = () => {
  const router = useRouter()
  const {characterId} = useLocalSearchParams<{characterId: string}>()

  const {currentCharacter, changeCurrentCharacter} = useContext(CharacterContext)
  const {logout, isAuthenticated, authChecked} = useAuth()
  const {data: character, isLoading: characterLoading} = useCharacterDetails(characterId, currentCharacter?.level || 0)
  const {data: races, isLoading: racesLoading} = useRaces()
  const {mutate: updateCharacter, isPending: editCharacterPending} = useUpdateCharacter()

  const [showEditModal, setShowEditModal] = useState(false)
  const [openTab, setOpenTab] = useState<TabKey>('info')

  if (!authChecked || characterLoading || racesLoading) {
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
  if (!character || !currentCharacter) {
    return <Redirect href="/characters" />
  }

  let featureList: IFeature[] = character.featureDecisions.map(fd => fd.feature)
  character.characterClasses.map(cc => {
    const features = cc.class.classFeatures.map(cf => cf.feature)
    featureList = [...featureList, ...features]
  })
  let spellList: ISpell[] = []
  character.characterClasses.map(cc => {
    const spells = cc.class.classSpells.map(cf => cf.spell)
    spellList = [...spellList, ...spells]
  })

  let buttonText = ''

  if (character.characterClasses.length === 0) {
    buttonText = 'Choose class'
  } else if (
    character.characterClasses.length === 1 &&
    character.characterClasses[0].class.subclassChoiceLevel === character.level + 1
  ) {
    buttonText = 'Choose subclass'
  } else {
    buttonText = 'Level up'
  }

  const handleEditCharacter = (data: CharacterFormData) => {
    try {
      updateCharacter(
        {characterId, input: data},
        {
          onSuccess: () => {
            setShowEditModal(false)
          },
        },
      )
    } catch (err) {}
  }
  const handleReturn = () => {
    changeCurrentCharacter(null)
    router.push('/characters')
  }
  const handleLevelUpPress = () => {
    if (character.characterClasses.length === 0) {
      router.push(`/${characterId}/mainClasses`)
    } else if (
      character.characterClasses.length === 1 &&
      character.characterClasses[0].class.subclassChoiceLevel === character.level + 1
    ) {
      router.push(`/${characterId}/${character.characterClasses[0].class.id}`)
    } else {
      router.push(`/${characterId}/levelup`)
    }
  }

  return (
    <SafeAreaView style={{flex: 1}}>
      <Box className="flex-1 bg-white dark:bg-gray-900">
        <HStack className="items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <VStack space="xs" className="items-start">
            <Button variant="link" onPress={handleReturn}>
              <Icon as={ArrowLeftIcon} size="xl" />
              <ButtonText>Characters</ButtonText>
            </Button>
            <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">{character.name}</Text>
            <Text className="text-xl text-gray-900 dark:text-gray-100">Level {character.level}</Text>
            {character.characterClasses.map(cc => (
              <Text key={`characterClasses${cc.classId}`} className="text-xl text-gray-900 dark:text-gray-100">
                {cc.class.name}
              </Text>
            ))}
          </VStack>

          {character.level < 6 && (
            <Button onPress={handleLevelUpPress}>
              <ButtonText>{buttonText}</ButtonText>
            </Button>
          )}
          <VStack space="lg" className="items-start">
            <Button variant="link" onPress={() => logout()}>
              <Icon as={SettingsIcon} size="xl" />
              <ButtonText>logout</ButtonText>
            </Button>
            <Button variant="link" onPress={() => setShowEditModal(true)}>
              <Icon as={EditIcon} size="xl" />
              <ButtonText>Edit</ButtonText>
            </Button>
          </VStack>
        </HStack>

        <TabSelect defaultTab={openTab} onChange={tab => setOpenTab(tab)} />

        {openTab === 'info' && (
          <ScrollView>
            <Box className="p-6">
              <VStack space="md">
                <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Character description</Text>
                <Text size="md" className="text-xl text-gray-900 dark:text-gray-100">
                  {character?.description}
                </Text>
                <AbilityScoresCard character={character} />
                <CharacterStatsCard character={character} />
                <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">{character.race.name}</Text>
                <Text size="md" className="text-xl text-gray-900 dark:text-gray-100">
                  {character.race.description}
                </Text>
                {character.characterClasses.map(cc => {
                  return (
                    <VStack space="md" key={cc.classId}>
                      <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">{cc.class.name}</Text>
                      <Text size="md" className="text-xl text-gray-900 dark:text-gray-100">
                        {cc.class.description}
                      </Text>
                    </VStack>
                  )
                })}
              </VStack>
            </Box>
          </ScrollView>
        )}

        {openTab === 'features' && (
          <LegendList
            data={featureList}
            keyExtractor={item => item.id}
            contentContainerStyle={{padding: 16}}
            ItemSeparatorComponent={() => <Box className="h-3" />}
            renderItem={({item}) => <FeatureCard feature={item} />}
            ListEmptyComponent={
              <Box className="items-center pt-20">
                <Text className="text-gray-500">No features yet.</Text>
              </Box>
            }
          />
        )}
        {openTab === 'spells' && (
          <LegendList
            data={spellList}
            keyExtractor={item => item.id}
            contentContainerStyle={{padding: 16}}
            ItemSeparatorComponent={() => <Box className="h-3" />}
            renderItem={({item}) => <SpellCard spell={item} />}
            ListEmptyComponent={
              <Box className="items-center pt-20">
                <Text className="text-gray-500">No spells yet.</Text>
              </Box>
            }
          />
        )}

        {showEditModal && (
          <Modal>
            <SafeAreaView>
              <CharacterForm
                initialValues={character}
                races={races || []}
                onCancel={() => setShowEditModal(false)}
                onSubmit={data => handleEditCharacter(data)}
                isLoading={editCharacterPending}
              />
            </SafeAreaView>
          </Modal>
        )}
      </Box>
    </SafeAreaView>
  )
}

export default DetailPage
