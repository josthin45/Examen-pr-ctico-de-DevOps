import { test } from 'node:test'
import assert from 'node:assert/strict'
import { example, invalidExample, validate } from './server/domain.mjs'
import { globalUsage, percentUsed } from './usage.mjs'

test('Regla del proyecto: la sesión debe pertenecer a un proyecto y durar entre 1 y 1440 minutos', () => {
  assert.equal(validate(example), undefined)
  assert.match(validate(invalidExample), /proyecto/)
  assert.match(validate({
    projects: example.projects,
    sessions: [{ ...example.sessions[0], minutes: 1441 }]
  }), /duración/)
})

test('Mejora: el resumen global calcula el porcentaje de horas usadas', () => {
  const usage = globalUsage(example.projects, example.sessions)
  assert.deepEqual(usage, { budget: 10, used: 30, percent: 5, remaining: 570 })
  assert.equal(percentUsed(30, 10), 5)
  const exceeded = globalUsage([{ budget: 1 }], [{ minutes: 120 }])
  assert.equal(exceeded.percent, 200)
  assert.equal(exceeded.remaining, 0)
})
