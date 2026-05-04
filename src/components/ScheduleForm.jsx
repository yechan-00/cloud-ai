// ScheduleForm.jsx
// 일정 등록 / 수정 공용 폼.
// editingItem이 있으면 수정 모드로 동작하고, 없으면 신규 등록 모드입니다.

import { useEffect, useState } from 'react'

const TYPE_OPTIONS = ['과제', '시험', '발표', '기타']
const PRIORITY_OPTIONS = ['낮음', '보통', '높음']
const STATUS_OPTIONS = ['진행 전', '진행 중', '완료']

const EMPTY_FORM = {
  subject: '',
  title: '',
  type: '과제',
  dueDate: '',
  priority: '보통',
  status: '진행 전',
  memo: '',
}

export default function ScheduleForm({ editingItem, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState('')

  // 수정 대상이 바뀌면 폼 값을 채우거나 초기화합니다.
  useEffect(() => {
    if (editingItem) {
      setForm({
        subject: editingItem.subject || '',
        title: editingItem.title || '',
        type: editingItem.type || '과제',
        dueDate: editingItem.dueDate || '',
        priority: editingItem.priority || '보통',
        status: editingItem.status || '진행 전',
        memo: editingItem.memo || '',
      })
    } else {
      setForm(EMPTY_FORM)
    }
    setError('')
  }, [editingItem])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // 간단한 유효성 검사: 과목명/제목/마감일은 필수
    if (!form.subject.trim() || !form.title.trim() || !form.dueDate) {
      setError('과목명, 일정 제목, 마감일은 필수 입력입니다.')
      return
    }
    setError('')
    onSubmit({
      subject: form.subject.trim(),
      title: form.title.trim(),
      type: form.type,
      dueDate: form.dueDate,
      priority: form.priority,
      status: form.status,
      memo: form.memo.trim(),
    })
    // 신규 등록 후엔 폼을 비웁니다. 수정은 App에서 editingId가 풀리며 자동 초기화됨.
    if (!editingItem) setForm(EMPTY_FORM)
  }

  const isEditing = Boolean(editingItem)

  return (
    <section className="form-section">
      <h2 className="form-section__title">
        {isEditing ? '일정 수정' : '새 일정 등록'}
      </h2>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form__row">
          <label className="form__field">
            <span>과목명 *</span>
            <input
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              placeholder="예: 자료구조"
              maxLength={50}
            />
          </label>

          <label className="form__field">
            <span>일정 제목 *</span>
            <input
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="예: 5장 과제 제출"
              maxLength={80}
            />
          </label>
        </div>

        <div className="form__row">
          <label className="form__field">
            <span>유형</span>
            <select name="type" value={form.type} onChange={handleChange}>
              {TYPE_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <label className="form__field">
            <span>마감일 *</span>
            <input
              name="dueDate"
              type="date"
              value={form.dueDate}
              onChange={handleChange}
            />
          </label>

          <label className="form__field">
            <span>중요도</span>
            <select name="priority" value={form.priority} onChange={handleChange}>
              {PRIORITY_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>

          <label className="form__field">
            <span>상태</span>
            <select name="status" value={form.status} onChange={handleChange}>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="form__field">
          <span>메모</span>
          <textarea
            name="memo"
            value={form.memo}
            onChange={handleChange}
            placeholder="추가로 기억할 내용을 적어주세요 (선택)"
            rows={2}
            maxLength={500}
          />
        </label>

        {error && <p className="form__error">{error}</p>}

        <div className="form__actions">
          <button type="submit" className="btn btn--primary">
            {isEditing ? '수정 저장' : '등록'}
          </button>
          {isEditing && (
            <button type="button" className="btn" onClick={onCancel}>
              취소
            </button>
          )}
        </div>
      </form>
    </section>
  )
}
