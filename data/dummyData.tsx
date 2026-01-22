import {ActionEconomy, MagicSchool} from '@/enums/enums'
import {
  IAppointment,
  ICharacter,
  IDndClass,
  IFeature,
  IFeatureChoice,
  IGenericEntity,
  ILevelupData,
  ISpell,
} from '@/models/databaseTypes'

// ----------------- Races -----------------
export const dummyRaces: IGenericEntity[] = [
  {
    id: 'race-1',
    name: 'Human',
    description: 'This is the human race.',
  },
  {
    id: 'race-2',
    name: 'Elf',
    description: 'This is the elven race.',
  },
]

// ----------------- Spells -----------------
export const dummySpells: ISpell[] = [
  {
    id: 'spell-1',
    name: 'Fireball',
    description:
      'A bright streak flashes from your pointing finger to a point you choose within range then blossoms with a low roar into an explosion of flame. Each creature in a 20-foot radius must make a Dexterity saving throw. A target takes 8d6 fire damage on a failed save, or half as much damage on a successful one. The fire spreads around corners. It ignites flammable objects in the area that aren’t being worn or carried.',
    spellLevel: 3,
    magicSchool: MagicSchool.Evocation,
    actionEconomy: ActionEconomy.Action,
  },
  {
    id: 'spell-2',
    name: 'Mage Armor',
    description: 'Protects a target by increasing their AC.',
    spellLevel: 1,
    magicSchool: MagicSchool.Abjuration,
    actionEconomy: ActionEconomy.Action,
  },
]

// ----------------- Features -----------------
export const dummyFeatures: IFeature[] = [
  {
    id: 'feature-1',
    name: 'feature 1',
    description: 'Deal extra damage when you have advantage.',
    allowChoiceOption: false,
    actionEconomy: ActionEconomy.BonusAction,
  },
  {
    id: 'feature-2',
    name: 'feature 2',
    description: 'Regain hit points as a bonus action.',
    allowChoiceOption: false,
    actionEconomy: ActionEconomy.BonusAction,
  },
  {
    id: 'feature-3',
    name: 'feature 3',
    description: 'Regain hit points as a bonus action.',
    allowChoiceOption: false,
    actionEconomy: ActionEconomy.BonusAction,
  },
  {
    id: 'feature-4',
    name: 'feature 4',
    description: 'Regain hit points as a bonus action.',
    allowChoiceOption: false,
    actionEconomy: ActionEconomy.BonusAction,
  },
  {
    id: 'feature-5',
    name: 'feature 5',
    description: 'Regain hit points as a bonus action.',
    allowChoiceOption: false,
    actionEconomy: ActionEconomy.BonusAction,
  },
  {
    id: 'feature-6',
    name: 'feature 6',
    description: 'Regain hit points as a bonus action.',
    allowChoiceOption: false,
    actionEconomy: ActionEconomy.BonusAction,
  },
]

// ----------------- Feature Choices -----------------
export const dummyFeatureChoices: IFeatureChoice[] = [
  {
    id: 'featureChoice-1',
    name: 'Fighting Style',
    description: 'Choose a preferred combat style.',
    numberOfChoices: 1,
    featureChoiceOptions: [
      {featureId: 'feature-5', feature: dummyFeatures[4]},
      {featureId: 'feature-6', feature: dummyFeatures[5]},
    ],
  },
  {
    id: 'featureChoice-2',
    name: 'Metamagic Options',
    description: 'Choose a metamagic option for sorcery.',
    numberOfChoices: 2,
    featureChoiceOptions: [
      {featureId: 'feature-3', feature: dummyFeatures[2]},
      {featureId: 'feature-4', feature: dummyFeatures[3]},
    ],
  },
]

// ----------------- Classes -----------------
export const dummyClasses: IDndClass[] = [
  {
    id: 'class-1',
    name: 'Wizard',
    description: 'A master of arcane magic.',
    customText: 'Focus on spellcasting and intelligence.',
    subclassChoiceLevel: 2,
    superClassId: 'class-0',
    classSpells: [
      {spellId: 'spell-1', spell: dummySpells[0]},
      {spellId: 'spell-2', spell: dummySpells[1]},
    ],
    classFeatures: [{featureId: 'feature-1', feature: dummyFeatures[0]}],
    classFeatureChoices: [{featureChoiceId: 'featureChoice-2', featureChoice: dummyFeatureChoices[1]}],
  },
  {
    id: 'class-2',
    name: 'Fighter',
    description: 'A skilled warrior with martial prowess.',
    customText: 'Focus on combat and versatility.',
    subclassChoiceLevel: 1,
    superClassId: 'class-0',
    classSpells: [],
    classFeatures: [{featureId: 'feature-2', feature: dummyFeatures[1]}],
    classFeatureChoices: [{featureChoiceId: 'featureChoice-1', featureChoice: dummyFeatureChoices[0]}],
  },
]

// ----------------- Characters -----------------
export const dummyCharacters: ICharacter[] = [
  {
    id: 'char-1',
    name: 'Alaric',
    description: 'A cunning wizard seeking knowledge.',
    level: 5,
    experience: 6500,
    hitPoints: 28,
    armorClass: 12,
    strength: 8,
    dexterity: 14,
    constitution: 12,
    intelligence: 18,
    wisdom: 10,
    charisma: 13,
    raceId: 'race-1',
    race: {id: 'race-1', name: 'Elf', description: 'Graceful and intelligent.'},
    featureDecisions: [{featureId: 'feature-3', feature: dummyFeatures[2]}],
    characterClasses: [{classId: 'class-1', class: dummyClasses[0]}],
  },
  {
    id: 'char-2',
    name: 'Borin',
    description: 'A brave fighter from the mountains.',
    level: 4,
    experience: 4800,
    hitPoints: 40,
    armorClass: 16,
    strength: 17,
    dexterity: 12,
    constitution: 15,
    intelligence: 10,
    wisdom: 11,
    charisma: 9,
    raceId: 'race-2',
    race: {id: 'race-2', name: 'Dwarf', description: 'Sturdy and resilient.'},
    featureDecisions: [{featureId: 'feature-2', feature: dummyFeatures[1]}],
    characterClasses: [{classId: 'class-2', class: dummyClasses[1]}],
  },
]
export const dummyEmptyCharacter: ICharacter = {
  id: 'char-2',
  name: 'Borin',
  description: 'A brave fighter from the mountains.',
  level: 0,
  experience: 4800,
  hitPoints: 40,
  armorClass: 16,
  strength: 17,
  dexterity: 12,
  constitution: 15,
  intelligence: 10,
  wisdom: 11,
  charisma: 9,
  raceId: 'race-2',
  race: {id: 'race-2', name: 'Dwarf', description: 'Sturdy and resilient.'},
  featureDecisions: [],
  characterClasses: [],
}

// ----------------- Appointments -----------------
export const dummyAppointments: IAppointment[] = [
  {
    id: 'appt-1',
    title: 'Training Session',
    description: 'Practice spellcasting techniques.',
    date: new Date('2026-01-20T14:00:00Z'),
    characterId: 'char-1',
    character: dummyCharacters[0],
  },
  {
    id: 'appt-2',
    title: 'Combat Drill',
    description: 'Sparring with fellow fighters.',
    date: new Date('2026-01-21T10:00:00Z'),
    characterId: 'char-2',
    character: dummyCharacters[1],
  },
]

// ----------------- LevelupData -----------------
export const dummyLevelupDataList: ILevelupData[] = [
  {
    spells: dummySpells,
    features: [dummyFeatures[0], dummyFeatures[1]],
    featureChoices: dummyFeatureChoices,
  },
]
