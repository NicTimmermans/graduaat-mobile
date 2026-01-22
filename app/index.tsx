import {StatusBar} from 'expo-status-bar'
import {type FunctionComponent} from 'react'
import {StyleSheet, Text, View} from 'react-native'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
})

const Index: FunctionComponent = () => {
  return (
    <>
      <View style={styles.container}>
        <Text>Open up /app/index.tsx to start working on your app!ttttttttttt</Text>
        <StatusBar style="auto" />
      </View>
    </>
  )
}

export default Index
