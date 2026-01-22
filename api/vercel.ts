import { AppointmentFormData } from '@/components/custom/appointmentForm'
import { CharacterFormData } from '@/components/custom/characterForm'
import {
  IAppointment,
  ICharacter,
  ICharacterClassesAndFeatureDecisions,
  IDndClass,
  IGenericEntity,
  ILevelupData,
} from '@/models/databaseTypes'
import { getToken } from '@/utils/authStorage'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

/**
 * ---------------------------------------------------------------------------------------------------------------------
 *                                          MUTATIONS & QUERIES
 * ---------------------------------------------------------------------------------------------------------------------
 */

export function useRaces() {
  return useQuery({
    queryKey: ['races'],
    queryFn: getRaces,
  })
}
export function useMainClasses() {
  return useQuery({
    queryKey: ['mainClasses'],
    queryFn: getMainClasses,
  })
}
export function useSubClasses(classId: string) {
  return useQuery({
    queryKey: ['subClasses'],
    queryFn: () => getSubClasses(classId),
  })
}
export function useCharacters() {
  return useQuery({
    queryKey: ['characters'],
    queryFn: getCharacters,
  })
}

export function useCreateCharacter() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CharacterFormData) => createCharacter(input),

    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['characters']})
    },
  })
}
export function useCharacterDetails(characterId: string, level: number) {
  return useQuery({
    queryKey: [`details_character${characterId}_level${level}`],
    queryFn: () => getCharacterAtLevel(characterId, level),
  })
}
export function useUpdateCharacter() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({characterId, input}: {characterId: string; input: CharacterFormData}) =>
      updateCharacter(characterId, input),

    onSuccess: character => {
      queryClient.invalidateQueries({queryKey: ['characters']})
      queryClient.invalidateQueries({queryKey: [`details_character${character.id}_level${character.level}`]})
      queryClient.invalidateQueries({queryKey: [`details_character${character.id}_level${character.level - 1}`]})
    },
  })
}
export function useDeleteCharacter() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (characterId: string) => deleteCharacter(characterId),

    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['characters']})
    },
  })
}
export function useCharacterLevelup(classIds: string[], level: number) {
  return useQuery({
    queryKey: [`levelup_classes${classIds.join('_')}_level${level}`],
    queryFn: () => getLevelUpData(classIds, level),
  })
}
export function useAppointments() {
  return useQuery({
    queryKey: ['appointments'],
    queryFn: getAppointments,
  })
}
export function useCreateAppointment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: AppointmentFormData) => createAppointment(input),

    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['appointments']})
    },
  })
}
export function useUpdateAppointment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({appointmentId, input}: {appointmentId: string; input: AppointmentFormData}) =>
      updateAppointment(appointmentId, input),

    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['appointments']})
    },
  })
}
export function useDeleteAppointment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (appointmentId: string) => deleteAppointment(appointmentId),

    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['appointments']})
    },
  })
}
export function useUpdateCharacterClassesAndFeatureDecisions() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({characterId, input}: {characterId: string; input: ICharacterClassesAndFeatureDecisions}) =>
      updateCharacterClassesAndFeatureDecisions(characterId, input),

    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['characters']})
    },
  })
}

/**
 * ---------------------------------------------------------------------------------------------------------------------
 *                                          API functions
 * ---------------------------------------------------------------------------------------------------------------------
 */
const baseUrl = 'https://dndlevelerbackend.vercel.app/api'

export type SignInResponse = {
  jwt: string
}

export async function signIn(email: string, password: string): Promise<SignInResponse> {
  const url = `${baseUrl}/auth`
  const response = await fetch(url, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email, password}),
  })

  if (response.status === 401) {
    throw new Error('Invalid email or password')
  }

  if (!response.ok) {
    throw new Error('Invalid credentials')
  }

  return await response.json()
}
export async function register(
  email: string,
  password: string,
  passwordConfirmation: string,
  username: string,
): Promise<SignInResponse> {
  const url = `${baseUrl}/register`
  const response = await fetch(url, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email, password, passwordConfirmation, username}),
  })

  if (response.status === 401) {
    throw new Error('Invalid email or password')
  }

  if (!response.ok) {
    throw new Error('Invalid credentials')
  }

  return await response.json()
}
export async function getRaces(): Promise<IGenericEntity[]> {
  const url = `${baseUrl}/races`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to fetch races')
  }

  const data = (await response.json()) as IGenericEntity[]
  return data
}
export async function getMainClasses(): Promise<IDndClass[]> {
  const url = `${baseUrl}/classes`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to fetch main classes')
  }

  const data = (await response.json()) as IDndClass[]
  return data
}
export async function getSubClasses(classId: string): Promise<IDndClass[]> {
  const url = `${baseUrl}/classes/${classId}`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to fetch sub classes')
  }

  const data = (await response.json()) as IDndClass[]
  return data
}
export async function getCharacters(): Promise<ICharacter[]> {
  const url = `${baseUrl}/characters`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to fetch characters')
  }

  const data = (await response.json()) as ICharacter[]
  return data
}

export async function getCharacterAtLevel(characterId: string, level: number): Promise<ICharacter> {
  const url = `${baseUrl}/characters/${characterId}/?level=${level}`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to fetch character')
  }

  const data = (await response.json()) as ICharacter
  return data
}

export async function createCharacter(input: CharacterFormData): Promise<ICharacter> {
  const url = `${baseUrl}/characters`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    throw new Error('Failed to create character')
  }

  const data = (await response.json()) as ICharacter
  return data
}

export async function updateCharacter(characterId: string, input: CharacterFormData): Promise<ICharacter> {
  const url = `${baseUrl}/characters/${characterId}`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    throw new Error('Failed to update character')
  }

  const data = (await response.json()) as ICharacter
  return data
}
export async function deleteCharacter(characterId: string): Promise<void> {
  const url = `${baseUrl}/characters/${characterId}`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to delete character')
  }
}

export async function getLevelUpData(classIds: string[], level: number): Promise<ILevelupData[]> {
  let result: ILevelupData[] = []

  for (let index = 0; index < classIds.length; index++) {
    const levelupData = await getLevelUpDataForClassAtLevel(classIds[index], level)
    result = [...result, levelupData]
  }

  return result
}
export async function getLevelUpDataForClassAtLevel(classId: string, level: number): Promise<ILevelupData> {
  const url = `${baseUrl}/levelup/?classId=${classId}&level=${level}`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to fetch levelupData')
  }

  const data = (await response.json()) as ILevelupData
  return data
}

export async function getAppointments(): Promise<IAppointment[]> {
  const url = `${baseUrl}/appointments`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to fetch appointments')
  }

  const data = (await response.json()) as IAppointment[]
  return data
}

export async function createAppointment(input: AppointmentFormData): Promise<IAppointment> {
  const url = `${baseUrl}/appointments`
  const token = await getToken()

  if (input.characterId === null || input.characterId === undefined) {
    input.characterId = ''
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    throw new Error('Failed to create appointment')
  }

  const data = (await response.json()) as IAppointment
  return data
}

export async function updateAppointment(appointmentId: string, input: AppointmentFormData): Promise<IAppointment> {
  const url = `${baseUrl}/appointments/${appointmentId}`
  const token = await getToken()

  if (input.characterId === null || input.characterId === undefined) {
    input.characterId = ''
  }

  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    throw new Error('Failed to update appointment')
  }

  const data = (await response.json()) as IAppointment
  return data
}

export async function deleteAppointment(appointmentId: string): Promise<void> {
  const url = `${baseUrl}/appointments/${appointmentId}`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to delete appointment')
  }
}

export async function updateCharacterClassesAndFeatureDecisions(
  characterId: string,
  input: ICharacterClassesAndFeatureDecisions,
): Promise<void> {
  const url = `${baseUrl}/characters/${characterId}`
  const token = await getToken()

  const response = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    throw new Error('Failed to update character')
  }
}
