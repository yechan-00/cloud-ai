// dateUtils.js
// 일정의 마감일을 기준으로 남은 일수와 긴급도(라벨)를 계산하는 모듈입니다.
// 시간(시/분/초)은 무시하고 "날짜" 단위로만 비교합니다.

const MS_PER_DAY = 1000 * 60 * 60 * 24

/**
 * 두 날짜의 시/분/초를 0으로 맞춘 뒤 일수 차이를 계산합니다.
 * 한국 시간대 같은 +UTC 환경에서도 D-Day가 어긋나지 않도록,
 * 두 날짜 모두 연·월·일만 추출한 새 Date 객체로 비교합니다.
 *
 * @param {string} dueDateStr - 'YYYY-MM-DD' 형태의 날짜 문자열
 * @returns {number|null} 양수=마감 전, 0=오늘, 음수=마감 지남, 잘못된 입력=null
 */
export function getDaysLeft(dueDateStr) {
  if (typeof dueDateStr !== 'string' || !dueDateStr) return null

  const due = new Date(dueDateStr)
  if (Number.isNaN(due.getTime())) return null

  const today = new Date()
  const dueOnly = new Date(due.getFullYear(), due.getMonth(), due.getDate())
  const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate())

  return Math.round((dueOnly - todayOnly) / MS_PER_DAY)
}

/**
 * 일정의 상태와 남은 일수를 합쳐 사용자에게 보여줄 라벨을 만듭니다.
 * 완료된 일정은 무조건 "완료"로 표시합니다.
 *
 * @param {string} status - "진행 전" | "진행 중" | "완료"
 * @param {string} dueDateStr - 'YYYY-MM-DD'
 * @returns {{ text: string, tone: 'done'|'overdue'|'urgent'|'soon'|'normal'|'neutral' }}
 */
export function getUrgencyLabel(status, dueDateStr) {
  if (status === '완료') {
    return { text: '완료', tone: 'done' }
  }

  const daysLeft = getDaysLeft(dueDateStr)
  if (daysLeft === null) {
    return { text: '날짜 없음', tone: 'neutral' }
  }
  if (daysLeft < 0) {
    return { text: `마감 지남 (${Math.abs(daysLeft)}일 전)`, tone: 'overdue' }
  }
  if (daysLeft === 0) {
    return { text: '오늘 마감', tone: 'urgent' }
  }
  if (daysLeft <= 3) {
    return { text: `긴급 (D-${daysLeft})`, tone: 'urgent' }
  }
  if (daysLeft <= 7) {
    return { text: `D-${daysLeft}`, tone: 'soon' }
  }
  return { text: `D-${daysLeft}`, tone: 'normal' }
}

/**
 * 요약 카드용: 일정 목록에서 임박(완료 아닌 + 0~3일 이내) 개수를 셉니다.
 */
export function countUrgent(schedules) {
  return schedules.filter((s) => {
    if (s.status === '완료') return false
    const d = getDaysLeft(s.dueDate)
    return d !== null && d >= 0 && d <= 3
  }).length
}

/**
 * 요약 카드용: 마감 지난 미완료 일정 개수를 셉니다.
 */
export function countOverdue(schedules) {
  return schedules.filter((s) => {
    if (s.status === '완료') return false
    const d = getDaysLeft(s.dueDate)
    return d !== null && d < 0
  }).length
}
