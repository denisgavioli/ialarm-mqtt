/** Select read-only TCP commands for a status poll independently of write permissions. */
export function getStatusCommands (server, cachedZones) {
  const { features, areas } = server
  const sensorsEnabled = features.includes('sensors')
  const alarmControlEnabled = features.includes('armDisarm')
  if (!sensorsEnabled && !alarmControlEnabled) return []

  const commands = []
  if (sensorsEnabled) commands.push('GetByWay')
  if ((!cachedZones || cachedZones.length === 0) && features.includes('zoneNames')) {
    commands.push('GetZone')
  }

  // The zone decoder requires the panel/area status in the same response.
  // These are read requests; they do not enable MQTT command subscriptions.
  commands.push(areas > 1 ? 'GetArea' : 'GetAlarmStatus')
  return commands
}
