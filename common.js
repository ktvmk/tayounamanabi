/* 共通の部品（団体の項目・写真の拡大・会の説明文） */
const E = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const br = s => E(s).replace(/\n/g, "<br>");
const byId = id => GROUPS.find(g => g.id === id);

const ALT = {
  kinoko_1:"森と川と山小屋のまわりで過ごすようすを集めた写真", kinoko_2:"木もれ日のさす林道", kinoko_3:"青空と山小屋", kinoko_4:"山のふもとに広がる田んぼ", kinoko_5:"澄んだ川", kinoko_6:"森の中の探検",
  ajisai_1:"会場のこども子育て交流プラザの建物", ajisai_2:"会場の入口にはられた、あじさいの会の案内", yumeniwa_1:"夢庭のメタバース空間の庭", yumeniwa_2:"自宅のパソコンから夢庭に参加するイメージ",
  thirdplace_1:"机といすが並ぶ学習室", thirdplace_2:"本を読みながらノートに書く手元", thirdplace_3:"スタッフが話をきくようす", thirdplace_4:"スタッフと一緒に学習するようす",
  wonderyou_1:"松林のそばに立つ建物と、カヌーの準備をする人たち", wonderyou_2:"青空の下、トランポリンで遊ぶ子どもたち", step_1:"木の机が並び、絵が飾られた部屋", step_2:"黄色いレインコートを着た子どもの絵（stepのキャラクター）"
};
/* 写真がまだ無い団体に入れる絵 */
const ART = {
  train:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="海辺を走る電車の絵"><rect width="400" height="300" fill="#bfe6f5"/><circle cx="316" cy="66" r="30" fill="#ffd95a"/><path d="M0 150q60-46 130-20t130-14 140 22v60H0z" fill="#8ccf9f"/><rect y="176" width="400" height="124" fill="#5fb37a"/><rect y="236" width="400" height="10" fill="#6b5747"/><g fill="#8a7461"><rect x="10" y="246" width="26" height="8"/><rect x="70" y="246" width="26" height="8"/><rect x="130" y="246" width="26" height="8"/><rect x="190" y="246" width="26" height="8"/><rect x="250" y="246" width="26" height="8"/><rect x="310" y="246" width="26" height="8"/><rect x="370" y="246" width="26" height="8"/></g><rect x="52" y="124" width="296" height="98" rx="16" fill="#fff7ea"/><path d="M52 176h296v30a16 16 0 0 1-16 16H68a16 16 0 0 1-16-16z" fill="#d8443a"/><g fill="#36586b"><rect x="74" y="140" width="46" height="32" rx="5"/><rect x="132" y="140" width="46" height="32" rx="5"/><rect x="222" y="140" width="46" height="32" rx="5"/><rect x="280" y="140" width="46" height="32" rx="5"/></g><rect x="187" y="138" width="26" height="78" rx="4" fill="#f1dcc0"/><rect x="191" y="144" width="18" height="30" rx="3" fill="#36586b"/><g fill="#2c2c33"><circle cx="104" cy="226" r="13"/><circle cx="142" cy="226" r="13"/><circle cx="258" cy="226" r="13"/><circle cx="296" cy="226" r="13"/></g></svg>`,
  tsubame:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="軒先を飛ぶつばめと、湯気のたつごはんの絵"><rect width="400" height="300" fill="#ffe08a"/><path d="M0 0h400v34L200 74 0 34z" fill="#b5654a"/><path d="M0 34 200 74 400 34v12L200 88 0 46z" fill="#8d4a35"/><g transform="translate(206 148) rotate(-14)"><path d="M-8 4C-60-40-104-44-142-34c44 8 70 26 100 54z" fill="#22344f"/><path d="M4 0C40-52 84-66 126-64 88-46 66-18 40 18z" fill="#2c4468"/><path d="M-34 20C-8-12 40-14 74 6c-22 26-70 36-108 14z" fill="#22344f"/><path d="M-30 22c30 14 66 10 94-10-14 26-60 38-94 10z" fill="#fff"/><path d="M58 0c14-8 30-4 36 8-12 8-28 8-38 2z" fill="#22344f"/><path d="M64 10c10 0 18-2 26-4-4 10-16 14-26 10z" fill="#d8553f"/><path d="m94 6 14 4-15 3z" fill="#e8a020"/><path d="M-30 18c-34 6-62 22-84 44 30-14 58-20 88-32zM-28 24c-26 16-42 36-52 60 20-24 40-36 62-50z" fill="#22344f"/><circle cx="80" cy="4" r="2.6" fill="#fff"/></g><g transform="translate(200 262)"><path d="M-46-10h92c0 30-20 44-46 44s-46-14-46-44z" fill="#fff"/><path d="M-42-10c6-24 78-24 84 0z" fill="#fffaf0"/><path d="M-46-10h92v7h-92z" fill="#d8553f"/></g></svg>`
};
function pic(g, i = 0, big = false){
  if(!g.photos.length) return `<div class="pic art">${ART[g.art]}</div>`;
  const p = g.photos[i];
  return `<button type="button" class="pic" data-lb="${g.id}" data-i="${i}" aria-label="${E(g.short)}の写真を大きく見る"><img src="img/${p}.jpg" alt="${E(ALT[p] || g.name)}"${big ? "" : ' loading="lazy"'}></button>`;
}
function thumbs(g){
  if(g.photos.length < 2) return "";
  return `<div class="thumbs">${g.photos.map((p, i) => `<button type="button" data-lb="${g.id}" data-i="${i}" aria-label="写真${i + 1}を大きく見る"><img src="img/${p}.jpg" alt="${E(ALT[p] || "")}" loading="lazy"></button>`).join("")}</div>`;
}
function facts(g){
  const c = [g.tel && `<a href="tel:${g.tel}">${g.tel}</a>`, g.mail && `<a href="mailto:${g.mail}">${E(g.mail).replace("@", "<wbr>@")}</a>`].filter(Boolean).join("<br>");
  const l = g.links.map(([t, h]) => `<a href="${E(h)}" target="_blank" rel="noopener">${E(t)}</a>`).join("");
  return `<dl class="facts">${[["対象", br(g.age)], ["活動日", br(g.days)], ["費用", br(g.fee)], ["場所", br(g.place)], ["連絡先", c], ["サイト", `<span class="links">${l}</span>`]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
}
const intro = g => g.intro.split("\n").map(p => `<p>${E(p)}</p>`).join("");
const note = g => g.note ? `<p class="note">${E(g.note)}</p>` : "";
const kinds = g => `<p class="kinds">${g.kind.map(k => `<b>${k}</b>`).join("")}${g.acts.map(a => `<span>${a}</span>`).join("")}</p>`;

/* 会の説明文 */
const WORRIES = ["学校に行くことが難しいけれど、どうしてよいのか悩んでいる","体を動かしたり、パソコンやゲームができたりする学びの場所が、学校のほかにもないかな？","フリースクールや支援の情報が知りたい","進路や学び方の選択肢を広げたい","同じ思いを持つ保護者とつながりたい"];
const POLICY = [
  ["教育機会確保法（2016年）","不登校の子どもには休養が必要な場合があること、学校以外の場での多様で適切な学習活動が重要であることを踏まえて支援する、と法律に定められています。"],
  ["文部科学省の通知（2019年）","「不登校児童生徒への支援の在り方について」では、支援の目標は「学校に登校する」という結果だけではなく、子どもが社会的に自立することだとされています。"],
  ["出席扱いになることも","フリースクールなどで学んだ日は、一定の要件のもと、在籍している学校の校長の判断で出席扱いにできます。まずは学校に相談してみてください。"]
];
const HISTORY = [["2022年8月","会を設立"],["2022年10月","「夢みる小学校」上映会・堀真一郎氏講演会"],["2023年7月","加盟団体の合同キャンプ"],["2023年10月","「みんなの学校」上映会・木村泰子氏講演会"],["2024年3月","多様な学びフェス"],["2025年9月","親子の居場所・多様な学び相談＆座談会（四日市市・津市）"],["2026年8月","ワンストップ型の保護者相談会（四日市市）"]];
const WORKS = ["普及啓発のためのイベントの実施","子どもの多様な学び場創設のための支援","相談窓口および相談会の運営","相談者が学び場を選択する支援","子どもの多様な学び場の実態調査"];
const html = {
  worries: () => `<h2>ひとりで悩まず、まずは相談を</h2><ul>${WORRIES.map(w => `<li>${E(w)}</li>`).join("")}</ul>`,
  policy: () => `<h2>学校以外の場で学ぶことは、国の方針でも認められています</h2><div class="cols">${POLICY.map(([t, b]) => `<div><h3>${t}</h3><p>${b}</p></div>`).join("")}</div><p class="note">不登校の小・中学生は全国で35万人を超えています（文部科学省 令和7年度「児童生徒の問題行動・不登校等生徒指導上の諸課題に関する調査」）。特別なことではありません。</p>`,
  about: () => `<h2>三重県内の学び場と支援者がつながる会です</h2><div class="aboutgrid"><div><p>子どもの多様な学びの選択肢を増やす活動を行うことにより、子どもの人権が尊重される教育環境を創ること。これが会の目的です。</p><p>自分らしく安心してすごせる居場所を、学びの場を、学びのスタイルを、子どもたちが自由に選択しやすくなる社会を目指しています。</p><h3>行っている活動</h3><ul>${WORKS.map(w => `<li>${w}</li>`).join("")}</ul></div><div><h3>これまでの歩み</h3><ol class="hist">${HISTORY.map(([a, b]) => `<li><time>${a}</time><span>${b}</span></li>`).join("")}</ol></div></div><h3>会員について</h3><div class="member"><p><b>正会員</b>会の目的に賛同し、子どもの多様な学び場を創ることに寄与する会員。総会での議決権があります。会費は団体が年3,000円、個人が年2,000円。団体には、個人が運営する任意団体やスクールも含みます。</p><p><b>賛助会員</b>会の目的に賛同し、支援を行う会員。会費はいただきません。</p></div><p class="note">入会をご希望の方は、入会申込書をご提出いただき、理事会の承認を経て入会となります。まずはお問い合わせください。</p>`,
  contact: () => `<h2>まずは、いまの状況をお聞かせください</h2><p>「どこに相談したらいいかわからない」という段階でも構いません。お住まいの地域と、いま困っていることを書いてお送りください。会から各スクール・居場所へおつなぎします。お子さんご本人からのご連絡も歓迎します。</p><a class="mail" href="mailto:${KAI_MAIL}"><small>メールで相談する</small>${KAI_MAIL.replace("@", "<wbr>@")}</a>`
};
document.querySelectorAll("[data-html]").forEach(el => { el.innerHTML = html[el.dataset.html](); });
document.querySelectorAll("[data-total]").forEach(el => { el.textContent = TOTAL; });

/* 写真の拡大（←→で送る・Escで閉じる） */
const lbEl = document.createElement("dialog");
lbEl.id = "lb";
lbEl.innerHTML = `<button type="button" class="x" aria-label="閉じる">閉じる</button><img alt=""><p></p><div><button type="button" data-d="-1">前の写真</button><button type="button" data-d="1">次の写真</button></div>`;
document.body.append(lbEl);
let lbG = null, lbI = 0;
function lbShow(){
  const n = lbG.photos.length, p = lbG.photos[lbI];
  lbEl.querySelector("img").src = `img/${p}.jpg`; lbEl.querySelector("img").alt = ALT[p] || "";
  lbEl.querySelector("p").textContent = `${lbG.name}（${lbI + 1}／${n}）`;
  lbEl.querySelector("div").hidden = n < 2;
}
function lbStep(d){ lbI = (lbI + d + lbG.photos.length) % lbG.photos.length; lbShow(); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-lb]");
  if(b){ lbG = byId(b.dataset.lb); lbI = +b.dataset.i; lbShow(); lbEl.showModal(); return; }
  const s = e.target.closest("#lb [data-d]");
  if(s){ lbStep(+s.dataset.d); return; }
  if(e.target === lbEl || e.target.closest("#lb .x")) lbEl.close();
});
lbEl.addEventListener("keydown", e => { if(e.key === "ArrowLeft") lbStep(-1); if(e.key === "ArrowRight") lbStep(1); });
