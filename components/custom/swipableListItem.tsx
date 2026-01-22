import {Text} from '@/components/ui/text'
import type {FunctionComponent, PropsWithChildren} from 'react'
import {useWindowDimensions} from 'react-native'
import {Gesture, GestureDetector} from 'react-native-gesture-handler'
import Animated, {useAnimatedStyle, useSharedValue, withTiming} from 'react-native-reanimated'
import {scheduleOnRN} from 'react-native-worklets'
import {Box} from '../ui/box'
import {HStack} from '../ui/hstack'

interface SwipeableListItemProps extends PropsWithChildren {
  onSwipeSucces: () => void
}

const SwipeableListItem: FunctionComponent<SwipeableListItemProps> = ({children, onSwipeSucces}) => {
  const xOffset = useSharedValue<number>(0)
  const deleteConfirmWidth = useSharedValue<number>(0)
  const startX = useSharedValue<number>(0)

  const dimensions = useWindowDimensions()
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{translateX: xOffset.value}],
    }
  })

  const gesture = Gesture.Pan()
    .onBegin(() => {
      startX.value = xOffset.value
    })
    .onUpdate(e => {
      if (startX.value + e.translationX < 0) {
        xOffset.value = startX.value + e.translationX
      }
    })
    .onEnd(e => {
      if (-1 * e.translationX > dimensions.width / 3) {
        xOffset.value = withTiming(-deleteConfirmWidth.value)

        scheduleOnRN(onSwipeSucces)
      } else {
        xOffset.value = withTiming(0)
      }
    })
    .activeOffsetX([-10, 10])

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[animatedStyle, {flexDirection: 'row'}]}>
        <Box className="w-full">{children}</Box>
        <Box className="w-4"></Box>
        <HStack
          onLayout={evt => deleteConfirmWidth.set(evt.nativeEvent.layout.width)}
          className="rounded-md items-center p-4">
          <Text className="text-xl font-bold text-red-600">Delete</Text>
        </HStack>
      </Animated.View>
    </GestureDetector>
  )
}

export default SwipeableListItem
