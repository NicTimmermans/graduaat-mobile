import {
  useCharacterDetails,
  useCharacterLevelup,
  useUpdateCharacter,
  useUpdateCharacterClassesAndFeatureDecisions,
} from '@/api/vercel'
import {CharacterFormData} from '@/components/custom/characterForm'
import {FeatureCard} from '@/components/custom/featureCard'
import {FeatureChoicesForm, FeatureChoicesFormData} from '@/components/custom/featureChoiceForm'
import {SpellCard} from '@/components/custom/spellCard'
import {Box} from '@/components/ui/box'
import {Button, ButtonText} from '@/components/ui/button'
import {HStack} from '@/components/ui/hstack'
import {Text} from '@/components/ui/text'
import {VStack} from '@/components/ui/vstack'
import {useAuth} from '@/context/authContext'
import {ICharacterClassesAndFeatureDecisions, IFeature, IFeatureChoice, ISpell} from '@/models/databaseTypes'
import {Redirect, useLocalSearchParams, useRouter} from 'expo-router'
import React, {FunctionComponent, useContext, useState} from 'react'
import {ScrollView} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import {CharacterContext} from '../_layout'

const LevelupPage: FunctionComponent = () => {
  const router = useRouter()
  const {characterId} = useLocalSearchParams<{characterId: string}>()

  const {currentCharacter, changeCurrentCharacter} = useContext(CharacterContext)

  const {isAuthenticated, authChecked} = useAuth()
  const {data: character, isLoading: characterLoading} = useCharacterDetails(characterId, currentCharacter?.level || 0)
  const {mutate: updateLevel, isPending: updateLevelPending} = useUpdateCharacter()
  const {mutate: updateFeatureDecisions, isPending: updateFeatureDecisionsPending} =
    useUpdateCharacterClassesAndFeatureDecisions()

  const nextLevel = Number(currentCharacter?.level) + 1 || 0
  const {data: levelupDataList, isLoading: levelupDataListLoading} = useCharacterLevelup(
    currentCharacter?.characterClasses ? currentCharacter?.characterClasses.map(cc => cc.class.id) : [],
    nextLevel,
  )

  const [formData, setFormData] = useState<FeatureChoicesFormData>({})

  if (!authChecked || characterLoading) {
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

  if (levelupDataListLoading) {
    return (
      <SafeAreaView style={{flex: 1}}>
        <Box className="items-center p-6">
          <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Loading...</Text>
        </Box>
      </SafeAreaView>
    )
  }

  let featureList: IFeature[] = []
  let spellList: ISpell[] = []
  let featureChoiceList: IFeatureChoice[] = []

  if (levelupDataList) {
    levelupDataList.map(ldl => {
      const features = ldl.features
      featureList = [...featureList, ...features]
    })
    levelupDataList.map(ldl => {
      const spells = ldl.spells
      spellList = [...spellList, ...spells]
    })
    levelupDataList.map(ldl => {
      const featureChoices = ldl.featureChoices
      featureChoiceList = [...featureChoiceList, ...featureChoices]
    })
  }

  const checkFormdata = () => {
    let requiredNumber = 0
    featureChoiceList.map(fc => {
      requiredNumber += fc.numberOfChoices
    })
    let selectedCount = 0
    Object.keys(formData).map(key => {
      selectedCount += formData[key].length
    })
    return requiredNumber === selectedCount
  }

  const handleUpdateFeatureDecisions = () => {
    console.log('handleUpdateFeatureDecisions called')
    let formFeatureIds: string[] = character.featureDecisions.map(fd => fd.featureId)

    Object.keys(formData).map(key => {
      formFeatureIds = [...formFeatureIds, ...formData[key]]
    })

    const input: ICharacterClassesAndFeatureDecisions = {
      classIds: character.characterClasses.map(cc => cc.class.id),
      featureIds: formFeatureIds,
    }
    try {
      updateFeatureDecisions(
        {characterId, input},
        {
          onSuccess: () => {
            console.log('updateFeatureDecisions success')
            currentCharacter.level++
            changeCurrentCharacter(currentCharacter)
            router.push(`/${characterId}`)
          },
        },
      )
    } catch (err) {}
  }
  const handleSubmit = () => {
    console.log('handleSubmit called')
    const input: CharacterFormData = {
      name: character.name,
      description: character.description,
      level: nextLevel,
      experience: character.experience,
      hitPoints: character.hitPoints,
      armorClass: character.armorClass,
      strength: character.strength,
      dexterity: character.dexterity,
      constitution: character.constitution,
      intelligence: character.intelligence,
      wisdom: character.wisdom,
      charisma: character.charisma,
      raceId: character.raceId,
    }
    try {
      updateLevel(
        {characterId, input},
        {
          onSuccess: () => {
            console.log('updateLevel success')
            if (featureChoiceList.length > 0) {
              handleUpdateFeatureDecisions()
            } else {
              currentCharacter.level++
              changeCurrentCharacter(currentCharacter)
              router.push(`/${characterId}`)
            }
          },
        },
      )
    } catch (err) {}
  }

  const confirmDisabled =
    updateFeatureDecisionsPending || updateLevelPending || !(featureChoiceList.length === 0 || checkFormdata())

  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView>
        <VStack space="md">
          <Box className="flex-1 bg-white dark:bg-gray-900">
            <HStack className="items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
              <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Level: {nextLevel}</Text>
              <Button
                onPress={() => router.push(`/${characterId}`)}
                disabled={updateFeatureDecisionsPending || updateLevelPending}>
                <ButtonText>Cancel</ButtonText>
              </Button>
            </HStack>
          </Box>
          <Box className="items-center">
            <Button onPress={handleSubmit} disabled={confirmDisabled}>
              <ButtonText>Confirm</ButtonText>
            </Button>
          </Box>
          {featureChoiceList.length > 0 && (
            <VStack space="lg">
              <Box className="p-2">
                <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Feature Choices:</Text>
              </Box>
              <FeatureChoicesForm
                featureChoices={featureChoiceList}
                onChange={selected => setFormData(selected)}
                isLoading={updateFeatureDecisionsPending || updateLevelPending}
              />
            </VStack>
          )}
          {featureList.length > 0 && (
            <VStack space="lg">
              <Box className="p-2">
                <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Features:</Text>
              </Box>
              <VStack space="xs">
                {featureList.map(feature => {
                  return <FeatureCard feature={feature} key={`feature_${feature.id}`} />
                })}
              </VStack>
            </VStack>
          )}
          {spellList.length > 0 && (
            <VStack space="lg">
              <Box className="p-2">
                <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Spells:</Text>
              </Box>
              <VStack space="xs">
                {spellList.map(spell => {
                  return <SpellCard spell={spell} key={`spell${spell.id}`} />
                })}
              </VStack>
            </VStack>
          )}
        </VStack>
      </ScrollView>
    </SafeAreaView>
  )
}

export default LevelupPage
