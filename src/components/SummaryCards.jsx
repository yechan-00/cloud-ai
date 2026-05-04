// SummaryCards.jsx
// 전체/완료/마감 임박/마감 지남 일정 개수를 카드로 표시합니다.

import { countUrgent, countOverdue } from '../utils/dateUtils.js'

export default function SummaryCards({ schedules }) {
  const total = schedules.length
  const done = schedules.filter((s) => s.status === '완료').length
  const urgent = countUrgent(schedules)
  const overdue = countOverdue(schedules)

  return (
    <section className="summary">
      <div className="summary__card">
        <span className="summary__label">전체 일정</span>
        <span className="summary__value">{total}</span>
      </div>
      <div className="summary__card summary__card--done">
        <span className="summary__label">완료</span>
        <span className="summary__value">{done}</span>
      </div>
      <div className="summary__card summary__card--urgent">
        <span className="summary__label">마감 임박 (3일 이내)</span>
        <span className="summary__value">{urgent}</span>
      </div>
      <div className="summary__card summary__card--overdue">
        <span className="summary__label">마감 지남</span>
        <span className="summary__value">{overdue}</span>
      </div>
    </section>
  )
}
