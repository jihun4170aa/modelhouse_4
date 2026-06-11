# 삼도이동 토지임대부 분양주택 — 사이버 모델하우스

제주특별자치도개발공사(JPDC) 삼도이동 토지임대부 분양주택 홍보 사이트입니다.

## GitHub Pages 배포 방법

1. 새 저장소를 만들고 이 폴더(`samda-pages/`) **안의 모든 파일**을 저장소 루트에 올립니다.
   (`index.html`이 저장소 최상단에 오도록 — 폴더째로 넣지 마세요.)
2. 저장소 **Settings → Pages** 로 이동합니다.
3. **Source** 를 `Deploy from a branch` 로 두고, Branch 를 `main` / 폴더 `/ (root)` 로 선택 후 **Save**.
4. 잠시 후 `https://<사용자명>.github.io/<저장소명>/` 에서 공개됩니다.

## 구성

```
index.html        진입 파일
app.jsx           헤더 · 라우터 (React)
content.jsx       페이지 · 섹션 · 데이터 (React)
styles.css        디자인 시스템 전역 스타일 (tokens 를 @import)
tokens/           색상 · 타이포 · 간격 · 폰트 토큰
assets/           로고 · 조감도 · 평면도 · 인테리어 이미지
.nojekyll         GitHub Pages 의 Jekyll 처리 비활성화
```

## 참고

- React · Babel · jQuery · fullPage.js 2.9.7 · Font Awesome 는 CDN으로 로드되므로
  **인터넷 연결이 필요**합니다. (사내망 등 폐쇄 환경 배포가 필요하면 알려주세요 —
  단일 HTML 파일로 인라인 번들해 드립니다.)
- 메인(홈)은 데스크톱(너비 ≥ 980px)에서 fullPage.js 섹션 스냅으로 동작하고,
  그 이하 폭에서는 일반 스크롤로 폴백됩니다.
- VR 뷰어와 지도는 자리표시자입니다. 실제 연동 자료가 있으면 교체 가능합니다.
- 커뮤니티 시설 이미지는 인테리어 렌더를 예시로 사용했습니다.
