import React, {useState} from 'react'
import {Pressable} from 'react-native'
import {Box} from '../ui/box'
import {HStack} from '../ui/hstack'
import {Text} from '../ui/text'

export type TabKey = 'info' | 'features' | 'spells'

type TabSelectProps = {
  defaultTab?: TabKey
  onChange?: (tab: TabKey) => void
}

export function TabSelect({defaultTab = 'info', onChange}: TabSelectProps) {
  const [selectedTab, setSelectedTab] = useState<TabKey>(defaultTab)

  const tabs: {key: TabKey; label: string}[] = [
    {key: 'info', label: 'Info'},
    {key: 'features', label: 'Features'},
    {key: 'spells', label: 'Spells'},
  ]

  const handleSelect = (key: TabKey) => {
    setSelectedTab(key)
    onChange?.(key)
  }

  return (
    <HStack className="border-b border-gray-200 dark:border-gray-700" style={{width: '100%'}}>
      {tabs.map(tab => {
        const isSelected = tab.key === selectedTab
        return (
          <Pressable key={tab.key} onPress={() => handleSelect(tab.key)} style={{flex: 1}}>
            {({pressed}) => (
              <Box
                className={`
                  px-4 py-2 items-center justify-center
                  ${isSelected ? 'border-b-2 border-blue-500' : ''}
                  ${pressed ? 'opacity-70' : 'opacity-100'}
                `}
                style={{alignItems: 'center', justifyContent: 'center'}}>
                <Text
                  className={`font-medium ${
                    isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-400'
                  }`}
                  style={{textAlign: 'center'}}>
                  {tab.label}
                </Text>
              </Box>
            )}
          </Pressable>
        )
      })}
    </HStack>
  )
}
