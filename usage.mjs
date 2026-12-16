// Cálculo compartido por la interfaz y por las pruebas automáticas.
// El presupuesto de cada proyecto se expresa en horas; las sesiones, en minutos.
export function percentUsed(minutes, budgetHours) {
  const budgetMinutes = Number(budgetHours) * 60
  return budgetMinutes > 0 ? Math.round((100 * Number(minutes)) / budgetMinutes) : 0
}

export function globalUsage(projects, sessions) {
  const budget = projects.reduce((sum, project) => sum + Number(project.budget), 0)
  const used = sessions.reduce((sum, session) => sum + Number(session.minutes), 0)
  return {
    budget,
    used,
    percent: percentUsed(used, budget),
    remaining: Math.max(0, Math.round(budget * 60 - used))
  }
}
