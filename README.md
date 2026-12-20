프로젝트 소개:

    새내기들이 학교에 쉽게 적응할 수 있도록 한동대 정보(RC, 기숙사, 학부, 건물 등)를
    스토리와 메모리 게임으로 재미있게 익히는 웹 서비스

주요 기능 및 차별성:
주요 기능:

    - 스토리 + 챕터(스테이지) 시스템: 챕터 1~3과 엔딩 스토리를 진행하며 학교 정보 학습.
    Enter 키로 대사를 넘기고, 말하지 않는 캐릭터는 채도를 낮춰 표시
    - 챕터별 난이도 잠금: 이전 챕터를 클리어해야 다음 챕터와 난이도 해금
    - 꽝 카드: 20초마다 빈 자리에 꽝 카드 생성, 선택 시 10점 차감
    - 포항 날씨 Open API 연동: 기상 코드에 따라 4종 배경(맑음/비/흐림/눈) 자동 변경,
    로딩 화면과 오류 시 기본 배경 처리
    - 이름 입력 유효성 검사: 공백/길이 초과 시 안내 문구와 CSS 변화로 안내
    - 중복 클릭 오류 수정: 이미 맞춘 카드나 빈 자리 클릭 차단
    - localStorage 기반 난이도별 랭킹

    차별성:
    - 기존 오픈소스는 목적 없는 단순 메모리 게임이었으나,
    학교 정보 학습이라는 목적과 스토리 흐름을 더해 하나의 서비스로 확장
    - 외부 API 의존 없이 랭킹을 localStorage로 안정적으로 보존

사용 기술 및 CSS Framework:

    - React, JavaScript, React Router, Zustand
    - Open API(포항 날씨, fetch API)
    - CSS Modules (별도 CSS Framework 미사용, grid로 768px 기준 반응형)
    - 배포: Vercel

설치 및 실행 방법:

    npm install
    npm run dev

    원본 오픈소스 URL 및 License:
    https://github.com/qafaraz/Memory-App-ReactJS
    라이센스: MIT License

Vercel 배포 URL:

    https://in-process-ten.vercel.app/

팀원별 담당 기능:

    - 박선호(22300283): 꽝 카드 생성, 이름 입력 유효성 검사 개선,
    날씨 배경(Open API) 및 로딩 화면, 중복 선택 오류 수정
    - 박유찬(22300304): 스토리 페이지 제작 및 각 페이지 연결(라우트 수정),
    챕터별 난이도 잠금 기능, 학교 정보 데이터 교체, 정보 패널 구현