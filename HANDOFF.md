# HANDOFF — 포트북: PT 파일로 저장 + 오토파일럿 (2026-12-22)

## 목표
- Packet Tracer식 장비·포트·IP·케이블·랙·평면도 기록 웹앱 "포트북". 사용자 요청 따라 기능 추가
- 진행 중 목표: 시안⑤ "Packet Tracer 파일로 저장"(.pkt 실험 + PT 붙여넣기용 설정 스크립트 .txt) 구현·배포
- 사용자: 한국어, 휴대폰·아이패드 사용, 실물 고증·PT UI 중시

## 현황
✓ 소스: 저장소 co2maker-cyber/router-SW main의 portbook.html (로컬 /home/user/router-sw). 최신 커밋 e73f37d
✓ 배포 v54: Artifact https://claude.ai/artifact/FYQKgaWku2cajbCZxXQ7L2 / Pages https://co2maker-cyber.github.io/router-SW/
✓ 이번 대화 추가 기능(v51~54): 평면도 치수 입력(층 대화상자·벽 두께·기둥), 꺾인 벽(pts 다각선·닫힌 벽·꼭짓점 편집·DXF), 자동 배치 피라미드(autoPosPyramid, ▾메뉴, 우클릭 "피라미드 꼭대기로" pyTop), 포트 실물 기준(planPorts·hwAudit·hwTidy·되돌리기, 모듈 자동 장착), 패킷 시뮬레이션(simBuild·simL2·simDiagnose, ✉패킷 도구·패널·ARP/ICMP 봉투·CLI ping 연동)
✓ ptEncode(xml) 추가(ptDecode 역함수, CompressionStream deflate + Twofish EAX) — tests/t_enc.js 왕복 OK
✗ .pkt 내보내기 본체 미구현: ptFromProject·ptScript·메뉴/대화상자 남음
✗ 실제 PT 저장 .pkt 본보기 없음(업로드·Drive 모두 없음) → 짐작 XML, PT에서 열릴지 미확인 → "실험" 표시 예정
△ 오토파일럿: AUTOPILOT.md 상태 "중지"(사용자 "잠깐 중지", 재개 "나중에")

## 결정사항
- 새 기능은 시안 이미지 먼저 → 사용자 "ㅇㅋ" 후 코드 수정 (사용자 상시 규칙). 시안⑤는 이미 승인됨(오토파일럿 시작 시 목표로 지정)
- 매 업데이트 후 접속 링크 3개(앱·Pages·저장소) 함께 안내 (사용자 요청)
- 배포까지 자동 (사용자 선택)
- 테스트는 저장소 tests/ 에 보관 — 작업 공간 교체로 /home/user/pktwork(테스트 28개·샘플 .pkt) 소실됨
- 오토파일럿 예약 = 이 대화로 실행(trig_014D3VM8Lj129bL5ky8hdUa3, 매시 31분) — 새 세션 방식은 push 403으로 3일간 결과 소실

## 이슈/주의
- ptDecode는 48바이트 미만 파일 거부
- 예약 실행이 "중지" 상태에서도 매시간 와서 한 줄 보고 반복 중 — 사용자가 원하면 예약 삭제/중지 고려
- Artifact 도구 교체됨: 이제 mcp__claude-artifacts__* (publish_files 등, slug FYQKgaWku2cajbCZxXQ7L2) — 첫 게시 전 guide(topic pages) 호출 필요
- 회귀 테스트 대부분 소실 → 배포 전 최소 스모크 테스트(Playwright, NODE_PATH=$(npm root -g)) 새로 작성 필요

## 다음 할 일
1. 사용자 지시 대기. 재개 시 AUTOPILOT.md 상태 "진행 중"으로 바꾸고 다음 할 일 1번부터
2. ptFromProject(): 프로젝트→PT XML (ptToProject가 읽는 구조 역방향: NETWORK/DEVICES/DEVICE/ENGINE{TYPE model,NAME,SAVE_REF_ID,MODULE/SLOT/MODULE/MODEL,RUNNINGCONFIG/LINE}, WORKSPACE/LOGICAL/X·Y, LINKS/LINK{TYPE,CABLE{FROM,TO,PORT×2,TYPE}}) + 내보낸 .pkt 재불러오기 테스트 tests/t_ptx.js
3. ptScript(): 장비·모듈 목록, 케이블표, 장비별 enable/conf t…end/write memory, PC IP 안내
4. 파일 메뉴 "Packet Tracer 파일로 저장" + 대화상자(.pkt 실험/설정 스크립트, PT 버전, ✓△✗ 목록) → 테스트 → 게시·push

## 참조
- 파일: /home/user/router-sw/portbook.html — 앱 전체(단일 HTML)
- 파일: /home/user/router-sw/AUTOPILOT.md — 오토파일럿 상태·규칙·기록
- 파일: /home/user/router-sw/tests/t_enc.js — `NODE_PATH=$(npm root -g) node tests/t_enc.js`
- 커밋: `git -c user.name="co2maker-cyber" -c user.email="co2maker-cyber@users.noreply.github.com" commit` → `git -c push.negotiate=true push origin main`
- 핵심 함수: ptDecode, ptEncode, ptToProject, readPacketTracer, hwPorts, ROUTERS, MODULES, saveFile, netModel, pingResult
