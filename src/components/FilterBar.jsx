// FilterBar.jsx
// 일정 목록의 정렬과 필터를 조작하는 컨트롤 바입니다.

const TYPE_FILTER = ['전체', '과제', '시험', '발표', '기타']
const STATUS_FILTER = ['전체', '진행 전', '진행 중', '완료']
const SORT_OPTIONS = ['마감일순', '중요도순', '등록순']

export default function FilterBar({
  filterType,
  setFilterType,
  filterStatus,
  setFilterStatus,
  sortBy,
  setSortBy,
  totalCount,
  visibleCount,
}) {
  return (
    <section className="filterbar">
      <div className="filterbar__group">
        <label className="filterbar__label">
          유형
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            {TYPE_FILTER.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="filterbar__label">
          상태
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            {STATUS_FILTER.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <label className="filterbar__label">
          정렬
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            {SORT_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="filterbar__count">
        {visibleCount} / {totalCount}건 표시
      </div>
    </section>
  )
}
