// ScheduleList.jsx
// 일정 카드들의 컨테이너. 비어있을 때 안내 문구를 보여줍니다.

import ScheduleItem from './ScheduleItem.jsx'

export default function ScheduleList({ schedules, onEdit, onDelete, onStatusChange }) {
  if (schedules.length === 0) {
    return (
      <section className="list">
        <div className="list__empty">
          아직 등록된 일정이 없습니다. 위 폼에서 첫 일정을 등록해보세요!
        </div>
      </section>
    )
  }

  return (
    <section className="list">
      {schedules.map((item) => (
        <ScheduleItem
          key={item.id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </section>
  )
}
