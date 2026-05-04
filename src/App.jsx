// App.jsx
// 최상위 컴포넌트. 일정 데이터를 useState로 관리하고,
// localStorage와 동기화하며, 하위 컴포넌트에 핸들러를 내려줍니다.

import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import SummaryCards from './components/SummaryCards.jsx'
import ScheduleForm from './components/ScheduleForm.jsx'
import FilterBar from './components/FilterBar.jsx'
import ScheduleList from './components/ScheduleList.jsx'
import { loadSchedules, saveSchedules, createId } from './utils/storage.js'
import { getDaysLeft } from './utils/dateUtils.js'

// 중요도 정렬용 가중치. 값이 작을수록 위로 옵니다.
const PRIORITY_ORDER = { 높음: 0, 보통: 1, 낮음: 2 }

export default function App() {
  // 전체 일정 목록.
  // useState의 lazy initializer를 사용하여 첫 렌더부터 localStorage 데이터로 시작합니다.
  // 이렇게 하면 별도의 "load useEffect"가 필요 없고, save useEffect가 첫 렌더에서
  // 빈 배열을 잘못 저장할 위험도 사라집니다.
  const [schedules, setSchedules] = useState(() => loadSchedules())

  // 수정 중인 일정 ID. null이면 새 일정 등록 모드.
  const [editingId, setEditingId] = useState(null)

  // 필터/정렬 상태
  const [filterType, setFilterType] = useState('전체')
  const [filterStatus, setFilterStatus] = useState('전체')
  const [sortBy, setSortBy] = useState('마감일순')

  // schedules가 바뀔 때마다 localStorage에 자동 저장합니다.
  useEffect(() => {
    saveSchedules(schedules)
  }, [schedules])

  // CREATE: 새 일정 추가
  function handleCreate(formData) {
    const newItem = {
      id: createId(),
      ...formData,
      createdAt: new Date().toISOString(),
    }
    setSchedules((prev) => [newItem, ...prev])
  }

  // UPDATE: 기존 일정 수정
  function handleUpdate(id, formData) {
    setSchedules((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...formData } : item)),
    )
    setEditingId(null)
  }

  // DELETE: 일정 삭제 (확인 후)
  function handleDelete(id) {
    if (window.confirm('이 일정을 삭제하시겠습니까?')) {
      setSchedules((prev) => prev.filter((item) => item.id !== id))
      if (editingId === id) setEditingId(null)
    }
  }

  // 상태 변경 (진행 전 / 진행 중 / 완료) - 카드의 빠른 토글용
  function handleStatusChange(id, newStatus) {
    setSchedules((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item)),
    )
  }

  // 수정 모드 진입
  function handleEditStart(id) {
    setEditingId(id)
    // 폼이 위에 있으니 자동으로 스크롤 이동
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // 수정 취소
  function handleEditCancel() {
    setEditingId(null)
  }

  // 폼 제출 핸들러: editingItem 유무에 따라 분기
  function handleFormSubmit(data) {
    if (editingItem) handleUpdate(editingItem.id, data)
    else handleCreate(data)
  }

  // 현재 수정 중인 일정 객체 (있다면)
  const editingItem = useMemo(
    () => schedules.find((s) => s.id === editingId) || null,
    [schedules, editingId],
  )

  // 필터링 + 정렬을 적용한 결과 목록.
  // 원본 schedules는 변경하지 않고, [...]로 복사한 배열을 정렬합니다.
  const visibleSchedules = useMemo(() => {
    let list = [...schedules]

    if (filterType !== '전체') {
      list = list.filter((s) => s.type === filterType)
    }
    if (filterStatus !== '전체') {
      list = list.filter((s) => s.status === filterStatus)
    }

    if (sortBy === '마감일순') {
      list.sort((a, b) => {
        const da = getDaysLeft(a.dueDate)
        const db = getDaysLeft(b.dueDate)
        // 날짜가 없는 항목은 가장 뒤로 정렬
        if (da === null && db === null) return 0
        if (da === null) return 1
        if (db === null) return -1
        return da - db
      })
    } else if (sortBy === '중요도순') {
      list.sort(
        (a, b) =>
          (PRIORITY_ORDER[a.priority] ?? 3) - (PRIORITY_ORDER[b.priority] ?? 3),
      )
    } else if (sortBy === '등록순') {
      list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
    }

    return list
  }, [schedules, filterType, filterStatus, sortBy])

  return (
    <div className="app">
      <Header />

      <SummaryCards schedules={schedules} />

      <ScheduleForm
        editingItem={editingItem}
        onSubmit={handleFormSubmit}
        onCancel={handleEditCancel}
      />

      <FilterBar
        filterType={filterType}
        setFilterType={setFilterType}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        sortBy={sortBy}
        setSortBy={setSortBy}
        totalCount={schedules.length}
        visibleCount={visibleSchedules.length}
      />

      <ScheduleList
        schedules={visibleSchedules}
        onEdit={handleEditStart}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />

      <footer className="footer">
        <p>© 강남대학교 학생용 MVP · 데이터는 이 브라우저에만 저장됩니다.</p>
      </footer>
    </div>
  )
}
