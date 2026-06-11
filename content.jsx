const { useState, useEffect } = React;

/* ============================================================
   MENU MODEL (2-depth)
   ============================================================ */
const MENU = [
  { id: 'about', emoji: '🏢', label: '사업안내', subs: [
    { id: 'overview', label: '사업개요' },
    { id: 'lease', label: '토지임대부 소개' },
    { id: 'directions', label: '오시는길' },
  ] },
  { id: 'complex', emoji: '🌳', label: '단지정보', subs: [
    { id: 'birdseye', label: '단지조감도' },
    { id: 'site', label: '단지배치도' },
    { id: 'dong', label: '동호수배치도' },
    { id: 'community', label: '커뮤니티' },
  ] },
  { id: 'unit', emoji: '🏠', label: '세대안내', subs: [
    { id: 'plan', label: '평면도' },
    { id: 'interior', label: '인테리어' },
    { id: 'vr', label: '사이버 모델하우스' },
    { id: 'finish', label: '마감재' },
  ] },
  { id: 'sales', emoji: '📅', label: '분양안내', subs: [
    { id: 'schedule', label: '분양일정' },
    { id: 'notice', label: '입주자모집공고' },
    { id: 'subscription', label: '청약안내' },
  ] },
];

/* ============================================================
   SHARED PRIMITIVES
   ============================================================ */
function SubBanner({ eyebrow, title, crumb }) {
  return (
    <section className="subbanner">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <div className="crumb">홈 › <b>{crumb}</b></div>
    </section>
  );
}

function Head({ kicker, title, sub }) {
  return (
    <div className="head">
      {kicker && <div className="kicker">{kicker}</div>}
      <h2>{title}</h2>
      {sub && <div className="sub" dangerouslySetInnerHTML={{ __html: sub }} />}
    </div>
  );
}

/* ============================================================
   DATA
   ============================================================ */
const OVERVIEW = [
  ['사업명', '삼도이동 토지임대부 분양주택'],
  ['사업위치', '제주특별자치도 제주시 삼도이동 1244-1 일원'],
  ['공급규모', '총 72세대 (전용 49㎡ · 59㎡)'],
  ['공급유형', '토지임대부 분양주택'],
  ['사업주체', '제주특별자치도개발공사 (JPDC)'],
  ['입주예정', '2027년 상반기'],
];
const LEASE_PTS = [
  { icon: 'fas fa-won-sign', h: '합리적인 분양가', p: '토지를 제외한 건물만 분양받아 초기 마련 부담을 크게 낮춥니다.' },
  { icon: 'fas fa-shield-alt', h: '안정적인 주거', p: '장기 토지임대 계약을 통해 안심하고 거주할 수 있습니다.' },
  { icon: 'fas fa-landmark', h: '공공의 신뢰', p: '제주특별자치도개발공사가 직접 공급하는 공공 분양주택입니다.' },
];
const DISTRICTS = [
  { img: 'district-1.png', h: '1지구 · 32세대', p: '49㎡ 8세대 · 59㎡ 24세대로 구성된 첫 번째 주거 블록입니다.' },
  { img: 'district-2.png', h: '2지구 · 40세대', p: '49㎡ 8세대 · 59㎡ 32세대로 구성된 두 번째 주거 블록입니다.' },
];
const DONG = [
  { zone: '1', label: '1지구 · 32세대', blocks: [{ b: '101동', s: '49 · 59타입' }, { b: '102동', s: '59타입' }] },
  { zone: '2', label: '2지구 · 40세대', blocks: [{ b: '201동', s: '49 · 59타입' }, { b: '202동', s: '59타입' }, { b: '203동', s: '59타입' }] },
];
const COMMUNITY = [
  { img: 'unit-59-interior.png', h: '커뮤니티 라운지', p: '입주민 소통 공간' },
  { img: 'unit-49-interior.png', h: '피트니스 센터', p: '일상 속 건강 관리' },
  { img: 'location-sanjicheon.png', h: '작은 도서관', p: '조용한 독서·학습' },
  { img: 'location-emart.png', h: '게스트하우스', p: '방문객 편의 공간' },
];
const TYPES = [
  { type: '49', img: 'unit-49-interior.png', rows: [['전용면적', '49.82㎡'], ['공급면적', '64.20㎡'], ['세대수', '16세대'], ['구조', '방2 · 욕실1 · 거실·주방']] },
  { type: '59', img: 'unit-59-interior.png', rows: [['전용면적', '59.94㎡'], ['공급면적', '77.30㎡'], ['세대수', '56세대'], ['구조', '방3 · 욕실2 · 거실·주방']] },
];
const INTERIORS = [
  { img: 'unit-49-interior.png', h: '49타입 거실', p: '밝은 우드톤과 채광으로 완성한 아늑한 생활공간' },
  { img: 'unit-59-interior.png', h: '59타입 거실', p: '넓은 개방감과 바다 조망을 고려한 프리미엄 설계' },
];
const MATERIALS = [
  ['거실·주방', '바닥', '강마루'],
  ['거실·주방', '벽 / 천장', '친환경 실크벽지'],
  ['주방', '가구', 'PET 도어 · 인조대리석 상판'],
  ['욕실', '바닥 / 벽', '포세린 타일 · 도기질 타일'],
  ['현관', '바닥', '포세린 타일'],
  ['창호', '전체', '시스템 이중창호 (복층유리)'],
  ['난방', '전체', '개별 도시가스 보일러'],
];
const SCHEDULE = [
  { icon: 'fas fa-calendar-alt', date: '2026년 6월 중', title: '모집공고', desc: '입주자모집공고문 게시 및 공개' },
  { icon: 'fas fa-clipboard-list', date: '2026년 7월 초', title: '청약접수', desc: '인터넷 및 방문 접수 (09:00~17:00)' },
  { icon: 'fas fa-trophy', date: '2026년 7월 중순', title: '당첨자 발표', desc: '당첨자 개별 통지 및 홈페이지 공고' },
  { icon: 'fas fa-file-signature', date: '2026년 8월 초', title: '계약체결', desc: '공급계약 체결 및 계약금 납부' },
  { icon: 'fas fa-key', date: '2027년 상반기', title: '입주 예정', desc: '입주 및 잔금 납부' },
];
const NOTICES = [
  { icon: 'fas fa-building', title: '공급규모', hi: '총 72세대', items: ['1지구: 32세대 (49㎡ 8 · 59㎡ 24)', '2지구: 40세대 (49㎡ 8 · 59㎡ 32)', '토지임대부 분양주택'] },
  { icon: 'fas fa-user-check', title: '신청자격', hi: '무주택세대구성원', items: ['제주특별자치도 거주 1년 이상', '세대주 또는 세대원', '청약통장 6회 이상 납입', '소득·자산 기준 충족'] },
  { icon: 'fas fa-won-sign', title: '공급금액', hi: '건물가격 기준', items: ['49㎡: 약 1억 2천만원', '59㎡: 약 1억 5천만원', '토지임대료 별도 (연 2% 내외)', '정확한 금액은 공고문 참조'] },
];
const STEPS = [
  { icon: 'fas fa-laptop', label: '청약접수', desc: '인터넷·방문 신청' },
  { icon: 'fas fa-list-ol', label: '서류심사', desc: '자격 확인' },
  { icon: 'fas fa-trophy', label: '당첨자 발표', desc: '개별 통지' },
  { icon: 'fas fa-file-signature', label: '계약체결', desc: '계약금 납부' },
  { icon: 'fas fa-key', label: '입주', desc: '잔금 납부' },
];
const A = 'assets/';

/* ============================================================
   SUB-SECTION COMPONENTS
   ============================================================ */
function Overview() {
  return (
    <section className="section anchor" id="overview">
      <div className="section-w">
        <Head kicker="BUSINESS OVERVIEW" title="사업개요" sub="공공의 신뢰와 프리미엄의 가치가 만나는 곳,<br/>새로운 주거 문화의 기준을 제시합니다." />
        <table className="ov-table"><tbody>
          {OVERVIEW.map(([k, v], i) => <tr key={i}><th>{k}</th><td>{v}</td></tr>)}
        </tbody></table>
      </div>
    </section>
  );
}
function Lease() {
  return (
    <section className="section tint anchor" id="lease">
      <div className="section-w">
        <Head kicker="LAND-LEASE HOUSING" title="토지임대부 분양주택이란" />
        <div className="lease">
          <div className="pic"><img src={A + 'concept-land-lease.png'} alt="토지임대부 개념" /></div>
          <div>
            <p className="lead">토지는 <b>공공이 소유</b>하고 <b>건물만 분양</b>받는 방식으로, 저렴한 가격으로 내 집 마련이 가능하며 장기 임대 계약을 통해 주거 안정성을 확보할 수 있습니다.</p>
            <div className="pts">
              {LEASE_PTS.map((pt, i) => (
                <div className="pt" key={i}>
                  <div className="ic"><i className={pt.icon}></i></div>
                  <div><h4>{pt.h}</h4><p>{pt.p}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function Directions() {
  return (
    <section className="section anchor" id="directions">
      <div className="section-w">
        <Head kicker="DIRECTIONS" title="오시는 길" />
        <div className="directions">
          <div className="map-stub"><span className="pin"><i className="fas fa-map-marker-alt"></i></span></div>
          <div className="dir-card">
            <h4 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '6px' }}>모델하우스 안내</h4>
            <div className="ln"><i className="fas fa-map-marker-alt"></i> 제주특별자치도 제주시 삼도이동 1244-1</div>
            <div className="ln"><i className="fas fa-phone"></i> 1588-0000</div>
            <div className="ln"><i className="fas fa-clock"></i> 평일 09:00 ~ 18:00 / 주말·공휴일 휴무</div>
          </div>
        </div>
      </div>
    </section>
  );
}
function AboutPage() {
  return <React.Fragment><Overview /><Lease /><Directions /></React.Fragment>;
}

function BirdsEye() {
  return (
    <section className="section anchor" id="birdseye">
      <div className="section-w">
        <Head kicker="BIRD'S EYE VIEW" title="단지 조감도" sub="제주 바다를 마주한 입지에 들어서는<br/>삼도이동 토지임대부 분양주택의 전경입니다." />
        <div className="aerial"><img src={A + 'rendering-aerial-alt.png'} alt="단지 조감도" /></div>
      </div>
    </section>
  );
}
function SiteLayout() {
  const legend = [
    { i: 'fas fa-car', t: '지하주차장' }, { i: 'fas fa-tree', t: '중앙 조경' },
    { i: 'fas fa-users', t: '커뮤니티동' }, { i: 'fas fa-walking', t: '보행자 동선' },
  ];
  return (
    <section className="section tint anchor" id="site">
      <div className="section-w">
        <Head kicker="SITE PLAN" title="단지 배치도" />
        <div className="aerial"><img src={A + 'rendering-aerial-main.png'} alt="단지 배치도" /></div>
        <div className="legend">
          {legend.map((l, i) => <span className="chip" key={i}><i className={l.i}></i>{l.t}</span>)}
        </div>
      </div>
    </section>
  );
}
function DongLayout() {
  return (
    <section className="section anchor" id="dong">
      <div className="section-w">
        <Head kicker="BUILDING LAYOUT" title="동호수 배치도" sub="2개 지구, 총 5개 동으로 구성됩니다." />
        <div className="dong-board">
          {DONG.map((z, i) => (
            <div className="dong-zone" key={i}>
              <div className="zttl"><span>{z.zone}</span>{z.label}</div>
              <div className="dong-row">
                {z.blocks.map((b, k) => (
                  <div className="dong-blk" key={k}><b>{b.b}</b><small>{b.s}</small></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Community() {
  return (
    <section className="section tint anchor" id="community">
      <div className="section-w">
        <Head kicker="COMMUNITY" title="커뮤니티 시설" sub="입주민의 일상을 풍요롭게 하는 생활 편의 공간입니다." />
        <div className="comm-grid">
          {COMMUNITY.map((c, i) => (
            <div className="comm-card" key={i}>
              <div className="ci"><img src={A + c.img} alt={c.h} /></div>
              <div className="cc"><h4>{c.h}</h4><p>{c.p}</p></div>
            </div>
          ))}
        </div>
        <p style={{ textAlign: 'center', marginTop: 22, fontSize: 13, color: 'var(--text-subtle)' }}>※ 커뮤니티 이미지는 예시이며 실제와 다를 수 있습니다.</p>
      </div>
    </section>
  );
}
function ComplexPage() {
  return <React.Fragment><BirdsEye /><SiteLayout /><DongLayout /><Community /></React.Fragment>;
}

function Plan() {
  return (
    <section className="section tint anchor" id="plan">
      <div className="section-w">
        <Head kicker="UNIT PLAN" title="타입별 평면도" sub="실속형 49타입과 특화 설계 59타입으로 공급됩니다." />
        <div className="type-grid">
          {TYPES.map((t, i) => (
            <div className="type-card" key={i}>
              <div className="tph"><img src={A + t.img} alt={t.type + '타입'} /></div>
              <div className="tcb">
                <div className="tt"><h3>{t.type} TYPE</h3></div>
                <table className="spec"><tbody>
                  {t.rows.map(([k, v], j) => <tr key={j}><th>{k}</th><td>{v}</td></tr>)}
                </tbody></table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Interior() {
  return (
    <section className="section anchor" id="interior">
      <div className="section-w">
        <Head kicker="INTERIOR" title="인테리어" sub="밝고 따뜻한 톤으로 완성한 프리미엄 주거 공간입니다." />
        <div className="int-grid">
          {INTERIORS.map((it, i) => (
            <div className="int-card" key={i}>
              <div className="ii"><img src={A + it.img} alt={it.h} /></div>
              <div className="ic"><h4>{it.h}</h4><p>{it.p}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function VR() {
  return (
    <section className="section tint anchor" id="vr">
      <div className="section-w">
        <Head kicker="CYBER MODEL HOUSE" title="사이버 모델하우스" />
        <div className="vr-frame">
          <div className="vemoji">👓</div>
          <h3>VR 모델하우스 준비 중입니다</h3>
          <p>실제 세대를 가상으로 둘러볼 수 있는 사이버 모델하우스를 준비하고 있습니다.</p>
          <button className="btn-gold">VR 둘러보기</button>
        </div>
      </div>
    </section>
  );
}
function Materials() {
  return (
    <section className="section anchor" id="finish">
      <div className="section-w">
        <Head kicker="FINISHING MATERIALS" title="마감재 안내" />
        <table className="mat-table">
          <thead><tr><th>구분</th><th>위치</th><th>마감재</th></tr></thead>
          <tbody>
            {MATERIALS.map((r, i) => <tr key={i}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}
          </tbody>
        </table>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--text-subtle)' }}>※ 마감재는 사정에 따라 동등 이상의 자재로 변경될 수 있습니다.</p>
      </div>
    </section>
  );
}
function UnitPage() {
  return <React.Fragment><Plan /><Interior /><VR /><Materials /></React.Fragment>;
}

function Timeline() {
  return (
    <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto', padding: '20px 0' }}>
      <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '3px', transform: 'translateX(-50%)', background: 'linear-gradient(180deg, var(--color-primary), var(--color-primary-hover))' }} />
      {SCHEDULE.map((s, i) => {
        const right = i % 2 === 0;
        return (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 80px 1fr', gap: '24px', marginBottom: '36px', alignItems: 'center' }}>
            {right ? <div /> : <TlCard s={s} align="right" />}
            <div style={{ gridColumn: 2, width: 76, height: 76, borderRadius: '50%', background: 'var(--gradient-brand)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, boxShadow: 'var(--shadow-brand)', zIndex: 2 }}>
              <i className={s.icon}></i>
            </div>
            {right ? <TlCard s={s} align="left" /> : <div />}
          </div>
        );
      })}
    </div>
  );
}
function TlCard({ s, align }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ gridColumn: align === 'right' ? 1 : 3, textAlign: align, background: '#fff', padding: '22px 26px', borderRadius: 'var(--radius-lg)', boxShadow: h ? 'var(--shadow-elevated)' : 'var(--shadow-card)', transform: h ? 'var(--lift-sm)' : 'none', transition: 'all var(--duration-fast)' }}>
      <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-primary)', marginBottom: 8 }}>{s.date}</div>
      <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 8 }}>{s.title}</h3>
      <p style={{ fontSize: 14, color: 'var(--text-subtle)', lineHeight: 1.7 }}>{s.desc}</p>
    </div>
  );
}
function Notice({ c }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ background: '#fff', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: h ? 'var(--shadow-elevated)' : 'var(--shadow-card)', transform: h ? 'var(--lift-sm)' : 'none', transition: 'all var(--duration-fast)' }}>
      <div style={{ background: 'var(--gradient-brand)', color: '#fff', padding: '22px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <i className={c.icon} style={{ fontSize: 26 }}></i>
        <h3 style={{ fontSize: 20, fontWeight: 700 }}>{c.title}</h3>
      </div>
      <div style={{ padding: '22px 24px' }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-primary)', marginBottom: 14, paddingBottom: 10, borderBottom: '2px solid var(--color-primary-light)' }}>{c.hi}</div>
        <ul>
          {c.items.map((it, k) => (
            <li key={k} style={{ position: 'relative', padding: '8px 0 8px 18px', fontSize: 14, color: 'var(--text-subtle)', lineHeight: 1.6 }}>
              <span style={{ position: 'absolute', left: 0, color: 'var(--color-accent-stone)', fontWeight: 700 }}>•</span>{it}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
function Step({ s, n }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ flex: '1 1 150px', maxWidth: 200, background: '#fff', padding: '28px 18px', borderRadius: 'var(--radius-lg)', boxShadow: h ? 'var(--shadow-elevated)' : 'var(--shadow-card)', transform: h ? 'var(--lift-md)' : 'none', transition: 'all var(--duration-fast)', textAlign: 'center' }}>
      <span style={{ display: 'inline-block', fontSize: 13, fontWeight: 700, color: '#fff', background: 'var(--color-primary)', padding: '6px 14px', borderRadius: 'var(--radius-pill)', marginBottom: 14 }}>STEP {String(n).padStart(2, '0')}</span>
      <div style={{ width: 72, height: 72, margin: '0 auto 14px', borderRadius: '50%', background: 'var(--gradient-tint)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}><i className={s.icon}></i></div>
      <h4 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 6 }}>{s.label}</h4>
      <p style={{ fontSize: 13, color: 'var(--text-subtle)', lineHeight: 1.5 }}>{s.desc}</p>
    </div>
  );
}
function ScheduleSection() {
  return (
    <section className="section tint anchor" id="schedule">
      <div className="section-w">
        <Head title="분양 일정" sub="단계별 일정을 확인하시고 일정에 맞춰 준비하시기 바랍니다." />
        <Timeline />
      </div>
    </section>
  );
}
function NoticeSection() {
  return (
    <section className="section anchor" id="notice">
      <div className="section-w">
        <Head title="입주자모집공고" sub="공급대상·신청자격·청약방법을 확인하시고 기한 내에 신청하시기 바랍니다." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
          {NOTICES.map((c, i) => <Notice key={i} c={c} />)}
        </div>
      </div>
    </section>
  );
}
function SubscriptionSection() {
  return (
    <section className="section tint anchor" id="subscription">
      <div className="section-w">
        <Head title="청약 절차" sub="청약 신청부터 입주까지의 절차를 안내합니다." />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'stretch', gap: 12, maxWidth: 1100, margin: '0 auto' }}>
          {STEPS.map((s, i) => (
            <React.Fragment key={i}>
              <Step s={s} n={i + 1} />
              {i < STEPS.length - 1 && <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-accent-stone)', fontSize: 26 }}><i className="fas fa-chevron-right"></i></div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
function SalesPage() {
  return (
    <React.Fragment>
      <div className="sales-head" style={{ paddingTop: 96 }}>
        <div className="row"><h2>분양안내</h2></div>
      </div>
      <ScheduleSection /><NoticeSection /><SubscriptionSection />
    </React.Fragment>
  );
}

/* ============================================================
   HOME (main overview — key info via scroll)
   ============================================================ */
const NAV_IMG = { about: 'concept-land-lease.png', complex: 'rendering-aerial-alt.png', unit: 'unit-59-interior.png', sales: 'rendering-aerial-main.png' };
const NAV_DESC = {
  about: '사업개요 · 토지임대부 제도 · 오시는 길',
  complex: '단지조감도 · 배치도 · 동호수 · 커뮤니티',
  unit: '평면도 · 인테리어 · 사이버 모델하우스 · 마감재',
  sales: '분양일정 · 입주자모집공고 · 청약안내',
};
function Footer({ onNav }) {
  return (
    <footer>
      <div className="foot-w">
        <img src={A + 'logo-jpdc.png'} alt="제주특별자치도개발공사" style={{ cursor: 'pointer' }} onClick={() => onNav && onNav('home')} />
        <p className="fcopy">
          삼도이동 토지임대부 분양주택 · 분양문의 1588-0000<br/>
          평일 09:00 ~ 18:00 / 주말 및 공휴일 휴무<br/>
          본 페이지는 토지임대부 분양주택 안내를 위한 사이버 모델하우스입니다.
        </p>
        <div className="foot-add">
          <p><b>1588-0000</b></p>
          <p><b>49㎡ ~ 59㎡ 분양</b></p>
        </div>
      </div>
    </footer>
  );
}

function Home({ onNav, onSolid }) {
  useEffect(() => {
    const $ = window.jQuery;
    if (!$ || !$.fn || !$.fn.fullpage) return;
    let built = false;
    const build = () => {
      if (built || window.innerWidth < 980) return;
      $('#fullpage').fullpage({
        sectionSelector: '.fp-section',
        verticalCentered: false,
        navigation: true,
        navigationPosition: 'right',
        scrollingSpeed: 700,
        fitToSection: true,
        onLeave: function (index, nextIndex) { if (onSolid) onSolid(nextIndex > 1); },
        afterLoad: function (anchor, index) { if (onSolid) onSolid(index > 1); },
      });
      built = true;
      if (onSolid) onSolid(false);
    };
    const destroy = () => {
      if (!built) return;
      try { $.fn.fullpage.destroy('all'); } catch (e) {}
      built = false;
    };
    const onResize = () => {
      if (window.innerWidth >= 980) build();
      else { destroy(); if (onSolid) onSolid(true); }
    };
    build();
    if (!built && onSolid) onSolid(true);
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('resize', onResize); destroy(); };
  }, []);
  return (
    <div id="fullpage">
      <section className="hero fp-section" id="home">
        <img src={A + 'rendering-aerial-main.png'} alt="삼도이동 조감도" />
        <div className="scrim"></div>
        <div className="hero-text">
          <div className="eyebrow">SAMDO 2-DONG</div>
          <h1>삼도이동<br/>토지 임대부 분양주택</h1>
          <p>더 현실적인 내 집 마련의 새로운 기준</p>
          <div className="hero-cta">
            <button className="btn-gold" onClick={() => onNav('unit', 'vr')}>사이버 모델하우스 입장하기</button>
            <button className="btn-ghost" onClick={() => onNav('sales')}>분양안내 보기</button>
          </div>
        </div>
        <div className="scroll-cue"><i className="fas fa-chevron-down"></i></div>
      </section>

      <section className="section fp-section">
        <div className="section-w intro">
          <Head kicker="ABOUT" title="공공이 짓는 프리미엄 주거" />
          <p className="lede">공공의 신뢰와 프리미엄의 가치가 만나는 곳. 토지는 공공이 소유하고 건물만 분양받는 토지임대부 방식으로, 합리적인 가격에 안정적인 내 집 마련의 기회를 제공합니다.</p>
          <div className="stats">
            <div className="stat"><div className="num">72<small>세대</small></div><div className="lbl">총 공급 규모</div></div>
            <div className="stat"><div className="num">49·59<small>㎡</small></div><div className="lbl">전용 면적 타입</div></div>
            <div className="stat"><div className="num">2027<small>년</small></div><div className="lbl">입주 예정 (상반기)</div></div>
          </div>

          <div className="home-sched">
            <div className="kicker" style={{ marginBottom: 26 }}>SALES SCHEDULE · 분양 일정</div>
            <div className="sched-mini">
              {SCHEDULE.map((s, i) => (
                <div className="sm-step" key={i}>
                  <div className="sm-dot"><i className={s.icon}></i></div>
                  <div className="sm-date">{s.date}</div>
                  <div className="sm-ttl">{s.title}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 38 }}>
              <button className="btn-gold" onClick={() => onNav('sales', 'schedule')}>분양안내 전체 보기</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="fp-section fp-auto-height">
        <div className="foot-w">
          <img src={A + 'logo-jpdc.png'} alt="제주특별자치도개발공사" style={{ cursor: 'pointer' }} onClick={() => onNav('home')} />
          <p className="fcopy">
            삼도이동 토지임대부 분양주택 · 분양문의 1588-0000<br/>
            평일 09:00 ~ 18:00 / 주말 및 공휴일 휴무<br/>
            본 페이지는 토지임대부 분양주택 안내를 위한 사이버 모델하우스입니다.
          </p>
          <div className="foot-add">
            <p><b>1588-0000</b></p>
            <p><b>49㎡ ~ 59㎡ 분양</b></p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================
   EXPORT
   ============================================================ */
Object.assign(window, {
  MENU, Home, Footer, AboutPage, ComplexPage, UnitPage, SalesPage,
});
