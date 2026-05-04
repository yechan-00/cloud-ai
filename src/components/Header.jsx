// Header.jsx
// 페이지 상단 제목과 서비스 설명을 표시합니다. 상태를 다루지 않는 단순 컴포넌트.

export default function Header() {
  return (
    <header className="header">
      <h1 className="header__title">강남대 과제·시험 일정 관리 도우미</h1>
      <p className="header__subtitle">
        과목별 과제, 시험, 발표 일정을 한 곳에서 관리하고 마감일을 놓치지 않도록 도와드립니다.
      </p>
    </header>
  )
}
