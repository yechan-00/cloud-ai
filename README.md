# 강남대 과제·시험 일정 관리 도우미

강남대학교 학생을 위한 과제·시험·발표 일정 관리 MVP 웹 서비스입니다.
React + Vite + localStorage 기반의 단일 페이지 애플리케이션으로 만들어졌고, Vercel 정적 호스팅으로 즉시 배포할 수 있습니다.

## 1. 빠른 실행

```bash
# 1) 의존성 설치
npm install

# 2) 개발 서버 실행 (기본: http://localhost:5173)
npm run dev

# 3) 프로덕션 빌드
npm run build

# 4) 빌드 결과 미리보기
npm run preview
```

## 2. 폴더 구조

```
.
├── package.json           # 의존성과 스크립트 정의
├── vite.config.js         # Vite + React 플러그인 설정
├── index.html             # HTML 진입점
├── vercel.json            # Vercel SPA 라우팅 설정
└── src/
    ├── main.jsx           # React 앱 마운트
    ├── App.jsx            # 최상위 컴포넌트, 상태와 핸들러 정의
    ├── App.css            # 전역/컴포넌트 스타일
    ├── utils/
    │   ├── storage.js     # localStorage 읽기/쓰기, ID 생성
    │   └── dateUtils.js   # 남은 일수, 긴급도 라벨 계산
    └── components/
        ├── Header.jsx         # 상단 제목/설명
        ├── SummaryCards.jsx   # 전체/완료/임박/지남 요약
        ├── ScheduleForm.jsx   # 등록/수정 폼
        ├── FilterBar.jsx      # 정렬/필터 컨트롤
        ├── ScheduleList.jsx   # 일정 카드 목록
        └── ScheduleItem.jsx   # 개별 일정 카드
```

## 3. 데이터 구조

브라우저의 `localStorage`에 `kangnam-schedules` 키로 다음 형태의 배열을 저장합니다.

```json
{
  "id": "1730000000000-abc123",
  "subject": "자료구조",
  "title": "5장 과제 제출",
  "type": "과제",
  "dueDate": "2026-05-15",
  "priority": "높음",
  "status": "진행 전",
  "memo": "교재 5장 연습문제 1~10번",
  "createdAt": "2026-05-04T10:00:00Z"
}
```

`type`은 `과제 | 시험 | 발표 | 기타`, `priority`는 `낮음 | 보통 | 높음`, `status`는 `진행 전 | 진행 중 | 완료` 중 하나입니다.

## 4. 주요 기능

- 일정 등록 / 조회 / 수정 / 삭제 (CRUD 모두 동작)
- 상태 관리 (진행 전 / 진행 중 / 완료) — 카드에서 즉시 변경
- 마감 임박/지남 자동 라벨 (오늘 기준 남은 일수 계산)
- 요약 카드: 전체 / 완료 / 마감 임박(3일 이내) / 마감 지남
- 정렬: 마감일순 / 중요도순 / 등록순
- 필터: 유형별 / 상태별
- 새로고침 후에도 데이터 유지 (localStorage 자동 동기화)

## 5. Vercel 배포 방법

1. 본 폴더를 GitHub 저장소로 push 합니다.
2. [vercel.com](https://vercel.com) 에서 새 프로젝트 생성 → GitHub 저장소 연결.
3. 프레임워크는 자동으로 **Vite**가 감지됩니다. 기본값(`npm run build`, 출력 `dist/`)을 그대로 두고 Deploy.
4. 배포 후 발급되는 URL(예: `https://your-app.vercel.app`)에서 즉시 사용 가능합니다.

별도의 환경 변수나 백엔드 설정은 필요 없습니다.

## 6. 주요 로직 한눈에 보기

- **localStorage 동기화**: `App.jsx`의 두 개 `useEffect`가 담당합니다. 마운트 시 1회 로드, `schedules` 변경 시마다 저장.
- **남은 일수 계산**: `dateUtils.js`의 `getDaysLeft`가 시/분/초를 잘라낸 뒤 단순 일수 차이를 반환합니다.
- **긴급도 라벨**: 완료(`완료`) → 음수(`마감 지남`) → 0(`오늘 마감`) → ≤3(`긴급 D-N`) → ≤7(`D-N`) → 그 외(`D-N`) 순서로 분기.
- **편집 모드**: `editingId`가 있으면 폼이 수정 모드로 전환됩니다. 저장 시 같은 id의 항목만 교체.

## 7. 알려진 제한 사항

- 데이터는 사용자 브라우저에만 저장됩니다. 다른 기기에서는 이어서 볼 수 없습니다.
- 시간(시·분) 단위 마감은 지원하지 않고 날짜 단위만 사용합니다.
- 알림(푸시/이메일) 기능은 없습니다.
