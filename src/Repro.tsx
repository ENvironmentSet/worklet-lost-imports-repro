import { runOnBackground, useState } from '@lynx-js/react'

export function Repro() {
  const [backgroundCalls, setBackgroundCalls] = useState(0)

  const onTap = () => {
    'main thread'
    void runOnBackground(() => {
      'background only'
      setBackgroundCalls(value => value + 1)
    })()
  }

  return (
    <view>
      <view
        main-thread:bindtap={onTap}
        accessibility-label='Call runOnBackground from a main-thread worklet'
        accessibility-role='button'
      >
        <text>Tap to call runOnBackground</text>
      </view>
      <text>Background calls: {backgroundCalls}</text>
    </view>
  )
}
