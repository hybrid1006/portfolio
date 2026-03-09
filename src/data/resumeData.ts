import type {Project, Skill} from '../types';

export const projects: Project[] = [
    {
        id: 1,
        title: "고향사랑e음 운영 및 신규 서비스 구축",
        company: "집현전소프트 (운영사업부 차장/PL)",
        period: "2023.01 ~ 2025.03",
        summary: "대규모 공공 기부 서비스 운영 총괄 및 시스템 고도화",
        stack: ["Java", "Spring Boot", "JPA", "Oracle", "Notion", "Swagger"],
        description: [
            "기부 서비스 운영 및 신규 연계 서비스 구축(PL)",
            "연계 데이터 정합성 이슈 해결 및 쿼리 최적화를 통한 시스템 성능 개선",
            "기술 부채 해소를 위한 레거시 코드 리팩토링 주도",
            "AI 기반 이미지 통합 처리를 통한 웹 접근성 준수 및 보안 취약점 대응",
            "Notion 도입으로 업무 프로세스(이슈 관리, 배포 이력) 체계화 및 장애 대응 가이드 수립"
        ]
    },
    {
        id: 2,
        title: "여가부 아이돌봄서비스 디지털 서비스 개방 사업",
        company: "집현전소프트 (API 구축 팀장)",
        period: "2025.04 ~ 2025.08",
        summary: "공공 서비스 민간 개방을 위한 표준 API 설계 및 구축",
        stack: ["Java", "Spring Boot", "REST API", "Swagger"],
        description: [
            "아이돌봄 서비스 신청(정기, 단기, 긴급, 면접 등) 전반의 API 설계 및 분석",
            "Java 기반 백엔드 아키텍처 설계 및 비즈니스 로직 구축",
            "Swagger를 이용한 표준 API 명세서 도출 및 외부 연계 가이드 제공"
        ]
    },
    {
        id: 3,
        title: "자격증명 구축 및 사내 관리 시스템",
        company: "집현전소프트",
        period: "2025.08 ~ 2026.02",
        summary: "전자정부프레임워크 기반 통합 관리 시스템 개발",
        stack: ["eGovFrame", "JDK", "JPA", "Thymeleaf", "SSE"],
        description: [
            "제안 발표를 위한 서비스 분석/설계 및 사전 프로토타입 개발",
            "Thymeleaf 커스터마이징 및 iframe 탭 방식 View 처리 구현",
            "SSE(Server-Sent Events)를 활용한 실시간 알림 서비스 구축"
        ]
    },
    {
        id: 4,
        title: "에듀윌 지니어스 사내 시스템 및 학습 서비스",
        company: "㈜크몽 (솔루션개발팀 과장)",
        period: "2021.01 ~ 2022.12",
        summary: "전사 ERP 및 대용량 학습 플랫폼 엔진 운영/개선",
        stack: ["Java", "Spring", "MySQL", "FCM", "Redis"],
        description: [
            "사내 ERP(전자결재, 조직도, 메일 시스템) 및 관리자 시스템 총괄",
            "CS 업무 이관 시스템 구축 (메일/FCM 브라우저 알림 연동)",
            "학습 관리 플랫폼 엔진 고도화 및 대량 문제 등록 프로세스 개선",
            "나의 강의실 및 자기소개서 첨삭 서비스 등 고객 접점 시스템 운영"
        ]
    },
    {
        id: 5,
        title: "공간플랫폼 및 해양공간 통합관리 시스템",
        company: "아이텍코어 / 올포랜드 (과장)",
        period: "2019.08 ~ 2020.12",
        summary: "GIS 기반 행정 업무 및 해양 공간 데이터 분석 시스템",
        stack: ["Java", "Oracle Spatial", "PostgreSQL", "OpenLayers", "GeoServer"],
        description: [
            "경산시 도로점용/굴착 온라인 신청 및 행정업무 시스템 개발",
            "해양공간 특성평가, 상충분석 및 관리계획도서 관리 모듈 구축",
            "국토정보플랫폼 통합검색 및 시계열 영상 지도 서비스 구현"
        ]
    },
    {
        id: 6,
        title: "농심 율촌화학 ERP 시스템 구축",
        company: "율촌화학 (SI 과장)",
        period: "2019.03 ~ 2019.08",
        summary: "제조 실행 핵심 모듈 및 협력업체 연계 시스템",
        stack: ["Java", "Spring", "Oracle", "ERP"],
        description: [
            "제품별/공정별 수율 조회 및 일일 생산계획 수립 모듈 개발",
            "원가 자료 생성 및 월마감 보고서 자동화 시스템 구축",
            "협력업체 납품 예정 등록 시스템 연계"
        ]
    },
    {
        id: 7,
        title: "경기도 일자리 재단",
        company: "엠디시티 (SI 과장)",
        period: "2018.12 ~ 2019.03",
        summary: "빅데이터활용서비스 어드민 구축",
        stack: ["Java", "Spring", "JSP"],
        description: [
            "공공일자리 관리",
            "고용서비스의 정책비교",
            "구직자관리, 기업관리",
            "생애주기별 취업정보 검색 기능"
        ]
    },
    {
        id: 8,
        title: "CLOVIR VM 솔루션 및 VDI 관리 시스템",
        company: "메이드인헤븐 (과장)",
        period: "2018.06 ~ 2018.12",
        summary: "가상화 데스크톱(VDI) 자동 할당 및 대시보드 구축",
        stack: ["Spring Boot", "PostgreSQL", "VMware API", "Active Directory"],
        description: [
            "VMware 자동 할당 배치 기능 및 VDI 관리 기능 개발",
            "Active Directory 및 OU를 이용한 유저 동기화 모듈 구축",
            "드래그 앤 드롭 기반 VDI 모니터링 대시보드 설정 구현"
        ]
    },
    // ... 기존 1~7번 프로젝트 이후 추가
    {
        id: 9,
        title: "KISTI KARD 및 S&T 지식플랫폼 구축",
        company: "씽크트리 (선임연구원)",
        period: "2017.05 ~ 2017.11",
        summary: "연구 성과물 관리 및 과학기술 지식 오픈 플랫폼 개발",
        stack: ["Java", "Spring", "MySQL", "NDSL 연동", "OAuth2.0"],
        description: [
            "연구 성과물 등록/관리 및 CV 관리 시스템 개발, NDSL/KNOBAS 연동",
            "페이스북, 카카오 등 소셜 연동 회원가입 및 데이터 관리 모듈 구축"
        ]
    },
    {
        id: 10,
        title: "물류 및 건설 ERP 시스템 시리즈",
        company: "대원정보기술 / 와이즈랩",
        period: "2016.04 ~ 2017.05",
        summary: "다양한 산업군(물류, 건설, 유통)의 전사적 자원관리 시스템 구축",
        stack: ["Java", "Oracle", "MS-SQL", "MiPlatform", "jqxWidget"],
        description: [
            "SG건설 ERP: 노무관리(계약/출역), 공사관리(작업일보), i-Report 보고서 출력 구현",
            "JAROO/FC대승 물류 ERP: 매장 재고 현황, 입출고 및 QC 관리 시스템 개발",
            "초록마을 모바일 웹: 이벤트 신청 및 결제/취소 시스템, 푸시 알림 서비스 구축"
        ]
    },
    {
        id: 11,
        title: "통합재난안전정보체계 구축",
        company: "바이칼시스템즈",
        period: "2015.11 ~ 2016.04",
        summary: "국가 재난 대응을 위한 풍수해보험 업무 시스템 개발",
        stack: ["Java", "eGovFrame", "WebSquare", "Tibero", "AI Report"],
        description: [
            "풍수해보험 업무단 설계 및 손해평가인 인증서 출력 기능 개발",
            "보험 관련 통계 차트 및 보험사 전용 업무 시스템 구축"
        ]
    },
    {
        id: 12,
        title: "해양쓰레기 및 실시간 재난 예상 GIS 시스템",
        company: "BNTSOLUTION",
        period: "2014.05 ~ 2015.10",
        summary: "해양 환경 데이터 시각화 및 공간 정보 시스템 운영",
        stack: ["Java", "Spring", "Oracle Spatial", "OpenLayers", "GeoServer"],
        description: [
            "해양쓰레기 통합정보시스템 GIS 통계 및 공간 데이터 관리",
            "실시간 재난 예상 시스템 공간 정보 시각화 구현",
            "국가환경교육 통합사이트 '초록지팡이' 및 연안포탈 유지보수"
        ]
    },
    {
        id: 13,
        title: "초기 모바일 및 데이터 고도화 프로젝트",
        company: "HUATION / 온앤온시스템즈 / MT9 / 코다디자인",
        period: "2012.01 ~ 2014.03",
        summary: "Java 기반 웹 서비스와 안드로이드 앱 개발의 시작",
        stack: ["Android", "Java", "Spring", "MySQL", "DB Migration"],
        description: [
            "StatsCollect: Oracle to MySQL 데이터 마이그레이션 및 정합성 검증 (터키 시연회 성공)",
            "SMART HUERES: 콜센터 상담/녹취 업무 안드로이드 앱 전환 개발",
            "삼성 ChatON LBS 유지보수 및 JUnit 기반 테스트 수행",
            "이지플렉스/맥스과외 관리자 시스템 개발 및 유지보수"
        ]
    }
];

export const skills: Skill[] = [
    {
        category: "Backend",
        items: ["Java", "Spring Boot", "eGovFrame", "JPA", "Querydsl", "MyBatis", "Python"]
    },
    {
        category: "Database & GIS",
        items: ["Oracle Spatial", "MySQL", "PostgreSQL", "MariaDB", "Tibero", "GeoServer"]
    },
    {
        category: "Frontend & Interface",
        items: ["React", "TypeScript", "Thymeleaf", "Vue.js", "WebSquare", "MiPlatform"]
    },
    {
        category: "DevOps & Tools",
        items: ["Git/SVN", "Jenkins", "Docker", "Notion", "Jira", "Swagger"]
    }
];