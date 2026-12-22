import test from 'node:test'
import assert from 'node:assert/strict'
import { getStatusCommands } from '../utils/status-commands.js'

const readonly = ['sensors', 'events', 'zoneNames']

test('read-only sensor polling includes the decoder dependency', () => {
  assert.deepEqual(getStatusCommands({ features: readonly, areas: 1 }, [{}]), ['GetByWay', 'GetAlarmStatus'])
})

test('multi-area sensor polling reads area status', () => {
  assert.deepEqual(getStatusCommands({ features: readonly, areas: 2 }, [{}]), ['GetByWay', 'GetArea'])
})

test('empty zone cache loads zone names', () => {
  assert.deepEqual(getStatusCommands({ features: readonly, areas: 1 }, []), ['GetByWay', 'GetZone', 'GetAlarmStatus'])
})

test('control-only setting retains previous polling behavior', () => {
  assert.deepEqual(getStatusCommands({ features: ['armDisarm'], areas: 1 }, []), ['GetAlarmStatus'])
})

test('disabled polling does not send a command', () => {
  assert.deepEqual(getStatusCommands({ features: ['events'], areas: 1 }, []), [])
})
