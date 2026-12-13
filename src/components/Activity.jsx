import data from '../data/activity.js';

const DAY = 86400000;
const fmt = (d) => d.toISOString().slice(0, 10);
const level = (n) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 9 ? 3 : 4);

export default function Activity() {
  const byDate = Object.fromEntries(data.days.map((d) => [d.date, d]));
  const start = new Date('2026-01-04T00:00:00Z'); // 2026년 첫 일요일 기준
  const end = new Date(`${data.asOf}T00:00:00Z`);
  const weeks = [];
  for (let w = new Date(start); w <= end; w = new Date(w.getTime() + 7 * DAY)) {
    weeks.push([...Array(7)].map((_, i) => { const d = new Date(w.getTime() + i * DAY); return d > end ? null : fmt(d); }));
  }
  const months = weeks.map((wk, i) => { const m = Number(wk[0].slice(5, 7)); return i === 0 || m !== Number(weeks[i - 1][0].slice(5, 7)) ? `${m}월` : ''; });
  const max = Math.max(...data.repos.map((r) => r.count));
  return (
    <section className="section wrap activity" id="activity">
      <div className="sec-head">
        <div className="section-label"><span>05 / GITHUB ACTIVITY</span><h2>GitHub 작업 기록을<br />한곳에 모았습니다.</h2>
          <p className="muted">공개 저장소 {data.repos.length}개의 커밋 날짜를 모두 합친 기록입니다. ({data.asOf} 기준)</p></div>
        <aside className="sum-card"><p className="sum-title">집계 기준 안내</p>
          <p>GitHub 프로필의 <b>172 contributions</b>와 아래의 <b>{data.total} 커밋</b>은 산정 기준이 다릅니다.</p>
          <p>프로필 기여도는 커밋 외에 저장소 생성 등 다른 활동도 함께 세고, 아래 숫자는 공개 저장소의 커밋만 날짜별로 센 값입니다.</p></aside>
      </div>
      <div className="act-stats">
        <div><strong>{data.total}</strong><span>커밋</span></div>
        <div><strong>{data.activeDays}</strong><span>작업한 날</span></div>
        <div><strong>{data.repos.length}</strong><span>저장소</span></div>
        <div><strong>{data.days[0].date.slice(5).replace('-', '.')}–{data.days[data.days.length - 1].date.slice(5).replace('-', '.')}</strong><span>커밋 기간</span></div>
      </div>
      <div className="act-cal" role="img" aria-label={`2026년 작업일 ${data.activeDays}일, 커밋 ${data.total}건`}>
        <div className="act-months">{months.map((m, i) => <span key={i}>{m}</span>)}</div>
        <div className="act-grid">
          {weeks.map((wk, i) => (
            <div key={i} className="act-week">
              {wk.map((d, j) => {
                const n = d && byDate[d] ? byDate[d].count : 0;
                const tip = d ? `${d} · 커밋 ${n}건${n ? ' · ' + Object.keys(byDate[d].repos).join(', ') : ''}` : '';
                return <i key={j} className={d ? `lv${level(n)}` : 'none'} title={tip} />;
              })}
            </div>
          ))}
        </div>
        <div className="act-legend">적음 <i className="lv0" /><i className="lv1" /><i className="lv2" /><i className="lv3" /><i className="lv4" /> 많음</div>
      </div>
      <div className="act-repos">
        {data.repos.map((r) => (
          <a key={r.name} href={`https://github.com/Kkhgold/${r.name}`} target="_blank" rel="noopener noreferrer" className="act-repo">
            <span className="act-name">{r.name}</span>
            <span className="act-bar"><b style={{ width: `${(r.count / max) * 100}%` }} /></span>
            <span className="act-num">{r.count}건 · {r.days}일</span>
            <span className="act-range">{r.first.slice(5).replace('-', '.')} ~ {r.last.slice(5).replace('-', '.')}</span>
          </a>
        ))}
      </div>
      <details className="act-days"><summary>날짜별 작업 목록 보기 ({data.activeDays}일)</summary>
        <ul>{[...data.days].reverse().map((d) => (
          <li key={d.date}><b>{d.date}</b> {Object.entries(d.repos).map(([k, v]) => `${k} ${v}`).join(' · ')}</li>
        ))}</ul>
      </details>
    </section>
  );
}
