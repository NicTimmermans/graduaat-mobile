import { ActionEconomy, MagicSchool, Role } from '@/enums/enums'

export interface IGenericEntity {
  id: string
  name: string
  description: string
}

export interface ISpell extends IGenericEntity {
  spellLevel: number
  magicSchool: MagicSchool
  actionEconomy: ActionEconomy
}

export interface IFeature extends IGenericEntity {
  allowChoiceOption: boolean
  actionEconomy: ActionEconomy
}

export interface IFeatureChoice extends IGenericEntity {
  numberOfChoices: number
  featureChoiceOptions: {
    featureId: string
    feature: IFeature
  }[]
}
export interface IBaseDndClass extends IGenericEntity {
  customText: String
  subclassChoiceLevel: number
  superClassId: string
}
export interface IDndClass extends IBaseDndClass {
  classSpells: {
    spellId: string
    spell: ISpell
  }[]
  classFeatures: {
    featureId: string
    feature: IFeature
  }[]
  classFeatureChoices: {
    featureChoiceId: string
    featureChoice: IFeatureChoice
  }[]
}

export interface ICharacter extends IGenericEntity {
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
  raceId: string
  race: IGenericEntity
  featureDecisions: {
    featureId: string
    feature: IFeature
  }[]
  characterClasses: {
    classId: string
    class: IDndClass
  }[]
}

export interface IAppointment {
  id: string
  title: string
  description: string
  date: Date
  characterId: string
  character: ICharacter
}
export interface ILevelupData {
  spells: ISpell[]
  features: IFeature[]
  featureChoices: IFeatureChoice[]
}
export interface ICharacterClassesAndFeatureDecisions {
  classIds: string[]
  featureIds: string[]
}

export interface User {
  id: string
  email: string
  password: string
  username: string
  role: Role
}

export interface Session {
  id: string
  activeFrom: Date
  activeUntil: Date
  userId: string
  user: User
}
