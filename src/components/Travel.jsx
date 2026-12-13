const TRIPS = [
  { repo: 'sapporo-trip', place: '삿포로', title: '삿포로 여행 가이드', note: '12월 3~6일 일정·준비물·동선', tag: 'JAPAN' },
  { repo: 'sapporo-food-tour', place: '삿포로', title: '삿포로 여행 동선', note: '12.3~12.6 맛집과 이동 동선', tag: 'JAPAN' },
  { repo: 'sapporo-drive', place: '홋카이도', title: '홋카이도 렌터카 여행', note: '렌터카로 도는 드라이브 코스', tag: 'JAPAN' },
  { repo: 'yonago-trip', place: '요나고', title: '요나고 3박 4일', note: '요나고 3박 4일 여행 일정', tag: 'JAPAN' },
  { repo: 'hanoi-trip', place: '하노이', title: '하노이 여행 가격', note: '인천-하노이 3박 4일 항공권·숙소 최저가 (매일 업데이트)', tag: 'VIETNAM' },
  { repo: 'sydney-trip', place: '시드니', title: '시드니 9박 10일', note: '시드니 9박 10일 일정', tag: 'AUSTRALIA' },
  { repo: 'usa-mexico-trip', place: '뉴욕 · 칸쿤 · 라스베이거스', title: '미국·멕시코 여행', note: '뉴욕·칸쿤·라스베이거스 일정', tag: 'USA · MEXICO' },
  { repo: 'jebudo-drive', place: '제부도', title: '제부도 드라이브 동선', note: '당일 드라이브 코스', tag: 'KOREA' },
  { repo: 'dongtan-route', place: '동탄', title: '동탄 롯데 가는 길', note: '나들이 이동 경로 안내', tag: 'KOREA' },
];

export default function Travel() {
  return (
    <section className="section wrap travel" id="travel">
      <div className="section-label"><span>04 / TRAVEL</span><h2>여행을 좋아하고,<br />일정은 직접 웹으로 만듭니다.</h2>
        <p className="muted">가고 싶은 곳이 생기면 일정·동선·가격을 정리해 GitHub Pages로 올립니다. 카드를 누르면 실제 페이지가 열립니다.</p></div>
      <div className="trip-grid">
        {TRIPS.map((t) => (
          <a key={t.repo} className="trip-card" href={`https://kkhgold.github.io/${t.repo}/`} target="_blank" rel="noopener noreferrer">
            <span className="trip-tag">{t.tag}</span>
            <h3>{t.title}</h3>
            <p>{t.note}</p>
            <span className="trip-place">{t.place} <b>↗</b></span>
          </a>
        ))}
      </div>
    </section>
  );
}
