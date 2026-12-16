const MONTHS = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']

export const formatAverage = function (value) {
  if (!Number.isFinite(value)) {
    return '0,0'
  }
  return value.toFixed(1).replace('.', ',')
}

export const formatShortDate = function (isoDate) {
  const [, month, day] = isoDate.split('-').map(Number)
  return `${day} ${MONTHS[month - 1]}`
}

const padTwo = function (value) {
  return String(value).padStart(2, '0')
}

export const todayIso = function () {
  const now = new Date()
  return `${now.getFullYear()}-${padTwo(now.getMonth() + 1)}-${padTwo(now.getDate())}`
}
