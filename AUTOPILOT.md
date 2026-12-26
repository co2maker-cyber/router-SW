# AUTOPILOT

## 목표
포트북(portbook.html)에 시안 ⑤ "Packet Tracer 파일로 저장" 구현.
- 파일 메뉴에 "Packet Tracer 파일로 저장" 추가 → 대화상자에서 두 가지 중 선택
  1. .pkt 파일 (실험): 장비·모델·모듈·running-config·케이블·위치를 PT XML로 만들고 PT 7+ 방식(Twofish EAX + zlib)으로 암호화. PT 버전 선택(9.0 / 8.2). 저장 직후 앱 안의 PT 불러오기로 다시 읽어 장비·포트·IP·케이블이 그대로인지 자체 확인
  2. 설정 스크립트 (.txt): 장비 목록(모델·모듈) + 케이블 연결표 + 장비별 붙여넣기용 config(enable/conf t … end/write) + PC·서버 IP 설정 안내
- 대화상자에 담기는 것 ✓ / 바뀌는 것 △(모델 없는 장비 → Router-PT 등) / 빠지는 것 ✗(랙·평면도·메모·완료 체크) 표시
완료 조건: 위 기능 + 자동 테스트 통과(PC·휴대폰 화면, 콘솔 오류 없음, 기존 기능 회귀 없음) + Artifact 게시 + GitHub push

## 규칙
- 작업 위치: 클라우드 작업 공간, 저장소 co2maker-cyber/router-SW (main). 소스 = 저장소의 portbook.html
- 배포: 테스트 통과 시 자동. Artifact https://claude.ai/artifact/FYQKgaWku2cajbCZxXQ7L2 에 같은 파일 게시 → `git -c push.negotiate=true push origin main`
- 커밋 작성자: `git -c user.name="co2maker-cyber" -c user.email="co2maker-cyber@users.noreply.github.com" commit`
- 수정 금지: 사용자 데이터 삭제 동작(reload/erase로 기록 삭제 안 함), 기존 저장 형식(.json) 호환성
- 사용자 대화는 한국어. 새 기능 시안이 필요하면 이미지로 먼저 보여주고 승인 후 코드 수정
- 끝날 때마다 접속 링크(앱·GitHub Pages·저장소) 함께 안내
- 무응답 시: 안전한 작업만 계속 (테스트 작성·코드 정리·로컬 검증). 목표 밖 새 기능은 하지 않음

## 현재 상태
중지

## 다음 할 일
1. ptFromProject(): 프로젝트 → PT XML (ptToProject가 읽는 구조의 역방향: NETWORK/DEVICES/DEVICE/ENGINE{TYPE model, NAME, SAVE_REF_ID, MODULE/SLOT/MODULE/MODEL, RUNNINGCONFIG/LINE}, WORKSPACE/LOGICAL/X·Y, LINKS/LINK{TYPE eCopper·eFiber·eSerial, CABLE{FROM, TO, PORT×2, TYPE eStraightThrough·eCrossOver}}) + VERSION 9.0.0.0810. 테스트: 내보낸 .pkt를 앱의 "Packet Tracer 파일 불러오기"로 다시 읽어 장비·포트·IP·케이블 일치 (tests/t_ptx.js)
2. ptScript(): 설정 스크립트 텍스트 (장비 목록·모듈, 케이블표, 장비별 enable/conf t … end/write memory, PC IP 안내) + 테스트
3. 파일 메뉴 "Packet Tracer 파일로 저장" + 대화상자(.pkt 실험 / 설정 스크립트, PT 버전 선택, 담기는 것 ✓△✗ 목록), saveFile로 저장
4. 테스트(PC·휴대폰) + 기존 기능 확인 → Artifact 게시 → GitHub push → 상태 완료

## 승인 대기 (아직 반영 안 됨)
- 없음

## 답변 대기 질문
- 없음

## 기록
- 2026-12-21 사용자 "잠깐 중지" → 상태 중지(예약 작업은 남겨 둠). 원인 확인: 12-18~12-21 매시간 실행은 돌았지만 예약 세션에 저장소 쓰기 권한이 없어 push 403 → 2회차 작업(ptFromProject·설정 스크립트 일부)이 매번 그 세션 안에만 남고 사라짐. 재개 전에 예약 작업이 저장소에 push할 수 있게 고쳐야 함
- 2026-12-26 사용자 "예약 실행 멈춰줘" → 예약 작업 trig_014D3VM8Lj129bL5ky8hdUa3 비활성화(삭제 아님, 다시 켜기 가능). 재개 시 예약 다시 켜고 상태 "진행 중"으로
- 2026-12-18 1회차 질문 답변(사용자): "계획대로 계속" → 다음 할 일 순서 그대로
- 2026-12-18 1회차: ptEncode(xml) 추가(ptDecode의 역함수, CompressionStream deflate + Twofish EAX). tests/t_enc.js: 왕복 3건 OK, Twofish 공식 시험값 OK. 주의: ptDecode는 48바이트 미만 파일을 거부함(실제 내보내기는 훨씬 큼). 테스트는 이제 저장소 tests/ 에 둠(작업 공간이 바뀌어도 남도록). UI 변화 없음 → Artifact 게시 안 함
- 2026-12-18 오토파일럿 시작. 목표 = 시안 ⑤만, 배포까지 자동. 새 작업 공간이라 이전 테스트 폴더(/home/user/pktwork)와 시험용 .pkt가 없음 → 다시 만들어야 함. 실제 PT 저장 .pkt 본보기 없음(Drive에도 없음) → .pkt는 "실험"으로 표시
