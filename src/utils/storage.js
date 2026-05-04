// storage.js
// localStorage를 이용한 일정 데이터 CRUD 헬퍼 모듈입니다.
// 한 곳에서 키와 직렬화 로직을 관리하여, 다른 컴포넌트가 storage 구현을 몰라도 되게 합니다.

const STORAGE_KEY = 'kangnam-schedules'

// 모든 일정에 보장되어야 하는 필드의 기본값.
// 이전 버전에서 저장된 데이터에 누락된 필드가 있어도 안전하게 동작하도록 채워줍니다.
const DEFAULTS = {
  subject: '',
  title: '',
  type: '기타',
  dueDate: '',
  priority: '보통',
  status: '진행 전',
  memo: '',
  createdAt: '',
}

// 1) localStorage 사용 가능 여부 확인 (SSR/시크릿 모드/브라우저 비호환 환경 대비).
function isStorageAvailable() {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
  } catch {
    return false
  }
}

// 2) 한 건의 일정 데이터를 정규화합니다.
//    - 누락 필드 기본값 채우기
//    - id가 없으면 새로 부여
//    - 알 수 없는 필드는 그대로 보존하지 않고 버림(데이터 안정성)
function normalize(item) {
  if (!item || typeof item !== 'object') return null
  return {
    id: typeof item.id === 'string' && item.id ? item.id : createId(),
    subject: typeof item.subject === 'string' ? item.subject : DEFAULTS.subject,
    title: typeof item.title === 'string' ? item.title : DEFAULTS.title,
    type: typeof item.type === 'string' ? item.type : DEFAULTS.type,
    dueDate: typeof item.dueDate === 'string' ? item.dueDate : DEFAULTS.dueDate,
    priority: typeof item.priority === 'string' ? item.priority : DEFAULTS.priority,
    status: typeof item.status === 'string' ? item.status : DEFAULTS.status,
    memo: typeof item.memo === 'string' ? item.memo : DEFAULTS.memo,
    createdAt: typeof item.createdAt === 'string' ? item.createdAt : DEFAULTS.createdAt,
  }
}

// 3) 전체 일정 목록을 읽어옵니다.
//    저장된 값이 없거나 JSON 파싱에 실패하면 빈 배열을 돌려줍니다.
//    배열의 각 항목은 normalize를 거쳐 누락 필드가 채워집니다.
export function loadSchedules() {
  if (!isStorageAvailable()) return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.map(normalize).filter(Boolean)
  } catch (err) {
    console.error('일정 데이터를 불러오지 못했습니다:', err)
    return []
  }
}

// 4) 전체 일정 목록을 저장합니다. 호출 시 항상 배열을 통째로 덮어씁니다.
export function saveSchedules(schedules) {
  if (!isStorageAvailable()) return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schedules))
  } catch (err) {
    // 가장 흔한 케이스: QuotaExceededError. 사용자에게 알림 없이 콘솔로만 기록.
    console.error('일정 데이터를 저장하지 못했습니다:', err)
  }
}

// 5) 신규 일정에 부여할 고유 ID를 생성합니다.
//    timestamp + 랜덤 문자열 조합으로 충돌을 방지합니다.
export function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}
