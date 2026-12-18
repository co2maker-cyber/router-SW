# 테스트

Playwright(작업 공간에 미리 설치됨)로 실행합니다. 저장소가 /home/user/router-sw 에 있다고 가정합니다.

```
NODE_PATH=$(npm root -g) node tests/t_enc.js
```

- t_enc.js — .pkt 암호화(ptEncode) ↔ 해독(ptDecode) 왕복, Twofish 공식 시험값
