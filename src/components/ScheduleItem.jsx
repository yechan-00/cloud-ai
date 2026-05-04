// ScheduleItem.jsx
// 개별 일정 카드. 마감 라벨, 상태 변경 셀렉트, 수정/삭제 버튼을 포함합니다.

import { getUrgencyLabel } from '../utils/dateUtils.js'

const STATUS_OPTIONS = ['진행 전', '진행 중', '완료']

// CSS 클래스에는 영문만 사용합니다.
// 한국어 라벨 ↔ 영문 키 매핑으로 안정성과 도구 호환성을 확보합니다.
const TYPE_KEY = {
  과제: 'assign',
  시험: 'exam',
  발표: 'present',
  기타: 'etc',
}
const PRIO_KEY = {
  낮음: 'low',
  보통: 'mid',
  높음: 'high',
}

export default function ScheduleItem({ item, onEdit, onDelete, onStatusChange }) {
  const urgency = getUrgencyLabel(item.status, item.dueDate)
  const isDone = item.status === '완료'

  const typeKey = TYPE_KEY[item.type] || 'etc'
  const prioKey = PRIO_KEY[item.priority] || 'mid'

  // 카드 전체 색상 톤을 클래스로 지정합니다 (예: card--urgent)
  const cardClass = [
    'card',
    `card--${urgency.tone}`,
    isDone ? 'card--done' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={cardClass}>
      <header className="card__header">
        <div className="card__badges">
          <span className={`badge badge--type-${typeKey}`}>{item.type}</span>
          <span className={`badge badge--prio-${prioKey}`}>중요도 {item.priority}</span>
          <span className={`badge badge--urg-${urgency.tone}`}>{urgency.text}</span>
        </div>
        <span className="card__due">마감일: {item.dueDate || '미지정'}</span>
      </header>

      <h3 className="card__title">
        <span className="card__subject">[{item.subject}]</span> {item.title}
      </h3>

      {item.memo && <p className="card__memo">{item.memo}</p>}

      <footer className="card__footer">
        <label className="card__status">
          상태
          <select
            value={item.status}
            onChange={(e) => onStatusChange(item.id, e.target.value)}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <div className="card__actions">
          <button
            type="button"
            className="btn btn--small"
            onClick={() => onEdit(item.id)}
            aria-label={`${item.title} 수정`}
          >
            수정
          </button>
          <button
            type="button"
            className="btn btn--small btn--danger"
            onClick={() => onDelete(item.id)}
            aria-label={`${item.title} 삭제`}
          >
            삭제
          </button>
        </div>
      </footer>
    </article>
  )
}
