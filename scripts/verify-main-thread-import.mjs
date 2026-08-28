import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

execFileSync('npm', ['run', 'build:debug'], { stdio: 'inherit' })

const mainThreadSource = readFileSync(
  'dist/.rspeedy/main/main-thread.js',
  'utf8',
)
const workletStart = mainThreadSource.indexOf(
  'registerWorkletInternal("main-thread"',
)

if (workletStart === -1) {
  throw new Error('The fixture worklet was not emitted into main-thread.js.')
}

const workletSource = mainThreadSource.slice(workletStart, workletStart + 1_000)

if (!workletSource.includes('runOnBackground(')) {
  throw new Error('The fixture worklet no longer calls runOnBackground directly.')
}

if (mainThreadSource.includes('globalThis.runOnBackground')) {
  throw new Error('A global runOnBackground bridge hides the reproduction.')
}

console.log('Reproduced: the emitted main-thread worklet has a bare runOnBackground call.')
