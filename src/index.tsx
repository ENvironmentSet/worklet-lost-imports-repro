import { root } from '@lynx-js/react'
import { Repro } from './Repro.js'

root.render(
  <background-only fallback={<text>Hello, world!</text>}>
    <Repro />
  </background-only>,
)
