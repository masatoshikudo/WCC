import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { HomeB3Footer } from "@/components/home-b3/HomeB3Footer";
import { HomeB3Header } from "@/components/home-b3/HomeB3Header";
import { HomeB3Motion } from "@/components/home-b3/HomeB3Motion";
import { SlotsChip } from "@/components/home-b3/SlotsChip";
import { SplitH2 } from "@/components/home-b3/SplitH2";
import { HOME_FAQ_GROUPS } from "@/lib/home-faq";
import { WCC_BESPOKE_PLAN, WCC_EXTRAS, WCC_PACKAGE_PLANS } from "@/lib/plans";
import type { MonthAvailability } from "@/lib/reception";

import "@/components/home-b3/home-b3.css";
import "./lp.css";

/**
 * 広告・SNSから来る人向けのLP（/lp）。トップと同じB3デザインの部品・色を使う。
 * 原稿の正: 「For Your Wedding Day｜LP原稿」スプレッドシート（LP骨組み・LP原稿シート）
 * 原稿で【要確認】【要素材】のままの項目（お客様の声・2本目の納品日・追加FAQ5問など）は、決まるまで載せない。
 */

const ROOT_ID = "lp";
const BOOK = "/book";
const V = "/videos/realmoment";
const P = "/images/highlight-posters";

const d = (k: number): CSSProperties => ({ ["--d" as string]: k });
const yen = (n: number) => n.toLocaleString("ja-JP");

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function Cta({ className = "cta", style }: { className?: string; style?: CSSProperties }) {
  return (
    <Link className={className} href={BOOK} style={style}>
      まず相談する <Arrow />
    </Link>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow">
      <b />
      {children}
    </span>
  );
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

/** 作例の縦動画（画面に入った時だけ読み込んで再生：HomeB3Motion の .clip video） */
function Clip({ k, label, className = "" }: { k: string; label: string; className?: string }) {
  return (
    <span className={`clip ${className}`}>
      <video data-src={`${V}/realmoment-${k}.mp4`} poster={`${P}/realmoment-${k}.jpg`} muted loop playsInline preload="none" aria-label={label} />
    </span>
  );
}

/* ② 先に式を挙げた人の答え（Threadsでの卒花の返信を書き直したもの） */
const ANSWERS: { text: string; icon: ReactNode }[] = [
  {
    text: "結婚記念日に、家族で見る",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
        <path d="M12 17.5s-2.5-1.5-2.5-3a1.25 1.25 0 0 1 2.5 0 1.25 1.25 0 0 1 2.5 0c0 1.5-2.5 3-2.5 3z" />
      </>
    ),
  },
  {
    text: "式を挙げた日に、毎年見る",
    icon: (
      <>
        <circle cx="8" cy="7" r="3" />
        <circle cx="17" cy="9" r="2.3" />
        <path d="M2 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14 20c0-2.6 1.4-4.6 3-4.6s4 1.6 4 4.6" />
      </>
    ),
  },
  {
    text: "お色直しの間のゲストを、あとから見て楽しむ",
    icon: (
      <>
        <path d="M4 18V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-5 3z" />
        <path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01" />
      </>
    ),
  },
];

/* ④ 当日〜翌日の流れ */
const DAY = [
  { when: "当日", label: "支度" },
  { when: "当日", label: "挙式" },
  { when: "当日", label: "披露宴" },
  { when: "翌日", label: "1本目が届く", key: true },
];

/* ⑥ 使う場面（場面メモ＝卒花の返信から） */
const SCENES = [
  { k: "afterparty-1", text: "結婚記念日に、家族で観返す日に" },
  { k: "reception-1", text: "お色直しで席を外していた間に、ゲストが何をしていたか知りたい時に" },
  { k: "reception-2", text: "笑いたくなった時に、ふたりのスピーチを観返す時に" },
];

/* ⑨ プランの数字（上の段＝撮影と納品の早さ、下の段＝納品物） */
const SPECS: { num: number | string; unit: string; label: string }[] = [
  { num: 4, unit: "h", label: "連続で撮影" },
  { num: 24, unit: "h", label: "以内に1本目を納品" },
  { num: 2, unit: "本", label: "編集した縦動画" },
  { num: "All", unit: "", label: "撮影した素材すべて" },
];

const INCLUDED: { label: string; icon: ReactNode }[] = [
  {
    label: "挙式前のZOOM打ち合わせ",
    icon: (
      <>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path d="m16 10 5-3v10l-5-3" />
      </>
    ),
  },
  { label: "契約後のLINE相談", icon: <path d="M4 5h16v11H9l-5 4z" /> },
  {
    label: "メイキング・細部の撮影",
    icon: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-4.5-4.5" />
      </>
    ),
  },
  {
    label: "式場のフォト・ビデオと同時に撮影OK",
    icon: (
      <>
        <circle cx="8" cy="12" r="5" />
        <circle cx="16" cy="12" r="5" />
      </>
    ),
  },
];

const EXTRA_LABEL: Record<string, string> = {
  extension: "撮影時間の延長",
  "additional-edit": "編集動画の追加",
  "additional-staff": "撮影スタッフの追加",
  "gear-rental": "ご友人撮影用のOsmo Pocket貸出（最大2台）",
  travel: "関東圏外への出張",
};
const UNIT_LABEL: Record<string, string> = { time: "1時間", video: "1本", person: "1名", unit: "1台" };
const extraPrice = (e: (typeof WCC_EXTRAS)[number]) =>
  e.unit === "flat" ? `実費 + ${yen(e.priceYen)}円` : `+${yen(e.priceYen)}円 / ${UNIT_LABEL[e.unit]}`;

/* ⑩ 比較表（他社の欄は数字を出さない。スマホでも最初に見えるよう自社の列を左に置く） */
const COMPARE_HEAD = ["For Your Wedding Day", "式場のビデオ", "持ち込みのエンドロール"];
const COMPARE: { label: string; cells: [string, string, string] }[] = [
  { label: "届く日", cells: ["1本目は24時間以内", "式場による", "当日上映"] },
  { label: "形", cells: ["縦（9:16）", "横長", "横長"] },
  { label: "撮った素材", cells: ["すべて渡す", "式場による", "会社による"] },
  { label: "式場の撮影と一緒に", cells: ["頼める", "—", "—"] },
];

/* ⑪ 安心して申し込むために（文言は特商法表記・利用規約と同じ内容） */
const SAFE: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "相談のあとに支払い",
    text: "ZOOMとお見積もりのあと、カードで一括払い",
    icon: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18" />
      </>
    ),
  },
  {
    title: "入金で日程を確保",
    text: "支払いの完了で予約が確定します",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M4 10h16M9 3v4M15 3v4M9 15l2 2 4-4" />
      </>
    ),
  },
  {
    title: "日程変更は1回まで",
    text: "空きがある場合に振替できます",
    icon: <path d="M4 9h13M13 5l4 4-4 4M20 15H7M11 19l-4-4 4-4" />,
  },
  { title: "契約後はLINEで相談", text: "当日までの相談はLINEで", icon: <path d="M4 5h16v11H9l-5 4z" /> },
];

const CANCEL = [
  { when: "14日前まで", rate: "無料", pct: 0 },
  { when: "13〜8日前", rate: "30%", pct: 30 },
  { when: "7〜3日前", rate: "50%", pct: 50 },
  { when: "2日前〜前日", rate: "80%", pct: 80 },
  { when: "当日", rate: "100%", pct: 100 },
];

/* ⑬ 申し込みの3ステップ */
const STEPS = [
  { title: "フォームで連絡", text: "挙式日・開始時刻・式場名だけ 未定があっても大丈夫です" },
  { title: "ZOOMで打ち合わせ", text: "当日の流れや、残したい場面をお聞きします" },
  { title: "お見積もり→お支払い", text: "支払いの完了で予約が確定 その後はLINEで相談" },
];

export function LpB3({ openMonth }: { openMonth: MonthAvailability | null }) {
  const plan = WCC_PACKAGE_PLANS[0];
  const perHour = Math.round(plan.priceInTaxYen / 4);
  let faqIndex = 0;

  return (
    <div className="hb3 lp" id={ROOT_ID} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: `document.getElementById("${ROOT_ID}").classList.add("js")` }} />
      <HomeB3Header />

      {/* ① FV：文字の間に縦動画 */}
      <section className="hero" aria-label="For your wedding day">
        <div className="big" aria-hidden="true">
          <div className="row">
            <span className="w d1">For</span>
            <span className="pill">
              <video src={`${V}/fv-1.mp4`} poster={`${P}/realmoment-fv-1.jpg`} muted loop playsInline autoPlay preload="metadata" />
            </span>
            <span className="w d2">
              <em>your</em>
            </span>
          </div>
          <div className="row split">
            <span className="w d3">wedding</span>
            <span className="pill p2">
              <video src={`${V}/fv-2.mp4`} poster={`${P}/realmoment-fv-2.jpg`} muted loop playsInline autoPlay preload="metadata" />
            </span>
            <span className="w d4">day</span>
          </div>
        </div>
        <div className="sub">
          <p className="lp-lead">結婚式の一日を、スマホで何度でも観返せるように</p>
          <h1 lang="ja">昨日の結婚式を、次の日の朝にもう一度</h1>
          <ul className="lp-badges" aria-label="撮影と納品">
            <li>
              <b>4h</b>そばで撮影
            </li>
            <li>
              <b>24h</b>以内に1本目
            </li>
          </ul>
          <Cta />
          <SlotsChip month={openMonth} className="slots lp-slots" />
        </div>
      </section>

      {/* ② 困りごと：終わってから見る？ */}
      <section className="s light">
        <div className="wrap">
          <Eyebrow>Do you watch it again?</Eyebrow>
          <h2 className="lp-h2">結婚式の動画って、終わってから見る？</h2>
          <p className="lp-p">先に式を挙げた人に聞くと、こんな答えが返ってきました</p>
          <ul className="lp-answers">
            {ANSWERS.map((a, k) => (
              <li key={a.text} className="rv" style={d(k)}>
                <span className="ic">
                  <Icon>{a.icon}</Icon>
                </span>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ③ 放っておくと／解決したら：翌日にスマホへ届く */}
      <section className="s">
        <div className="wrap">
          <Eyebrow>The next morning</Eyebrow>
          <h2 className="lp-h2">結婚式の翌日、昨日の映像がスマホに届く</h2>
          <div className="lp-vs">
            <div className="lp-vs-before rv" style={d(0)}>
              <span className="lp-tag">式場の映像</span>
              <div className="lp-cal" aria-hidden="true">
                {Array.from({ length: 28 }, (_, k) => (
                  <i key={k} className={k === 0 ? "today" : k === 25 ? "far" : undefined} />
                ))}
              </div>
              <p>届くのは後日</p>
            </div>
            <div className="lp-vs-after rv" style={d(1)}>
              <span className="lp-tag">For Your Wedding Day</span>
              <div className="lp-phone">
                <Clip k="reception-2" label="披露宴の作例動画" className="lp-screen" />
                <div className="lp-notice">
                  <span className="lp-notice-ic" aria-hidden="true" />
                  <span>
                    <b>翌朝 8:00</b>
                    昨日の映像が届きました
                  </span>
                </div>
              </div>
              <p>余韻が残っているうちに、ふたりで観返せます</p>
            </div>
          </div>
        </div>
      </section>

      {/* ④ 解決のしくみ */}
      <section className="s dark">
        <div className="wrap">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="lp-h2">小さなカメラで、そばで4時間</h2>
          <ol className="lp-day">
            {DAY.map((s, k) => (
              <li key={s.label} className={`rv${s.key ? " key" : ""}`} style={d(k)}>
                <small>{s.when}</small>
                {s.label}
              </li>
            ))}
          </ol>
          <div className="lp-how">
            <div className="rv" style={d(0)}>
              <div className="lp-how-vis lp-cam" aria-hidden="true">
                <Icon>
                  <rect x="8" y="3" width="8" height="12" rx="2" />
                  <circle cx="12" cy="7.5" r="2" />
                  <path d="M10 15v6h4v-6" />
                </Icon>
              </div>
              <b>小さなカメラで撮る</b>
              <p>iPhoneとDJI Osmo Pocket 大きな機材は持ち込みません</p>
            </div>
            <div className="rv" style={d(1)}>
              <div className="lp-how-vis">
                <Clip k="afterparty-2" label="2次会の作例動画" className="lp-mini" />
              </div>
              <b>スマホで観やすい縦動画</b>
              <p>9:16で編集 InstagramやTikTokにもそのまま載せられます</p>
            </div>
            <div className="rv" style={d(2)}>
              <div className="lp-how-vis lp-grid" aria-hidden="true">
                {Array.from({ length: 12 }, (_, k) => (
                  <i key={k} />
                ))}
              </div>
              <b>撮った素材もすべて渡す</b>
              <p>編集した2本に入らなかった場面も残ります</p>
            </div>
          </div>
        </div>
      </section>

      {/* ⑤ 開発ストーリー */}
      <section className="s light">
        <div className="wrap lp-story">
          <div>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="lp-h2">
              海外の形を、
              <br />
              日本の結婚式に
            </h2>
          </div>
          <div className="lp-story-body">
            <p>
              アメリカでは、スマートフォンなどで結婚式の自然な瞬間を撮り、短い期間で届ける「ウェディングコンテンツクリエイター」というスタイルが広がっています
            </p>
            <p>ブランドづくりと映像制作をしてきた私たち2人が、その考え方を日本の結婚式に合わせて取り入れました</p>
            <p>特別な演出は加えず、その日にしかない表情や空気を、そのまま残します</p>
          </div>
        </div>
      </section>

      {/* ⑥ 使う場面 */}
      <section className="s dark">
        <div className="wrap">
          <Eyebrow>Scenes</Eyebrow>
          <h2 className="lp-h2">式が終わったあとも、何度でも</h2>
        </div>
        <div className="reel lp-scenes">
          {SCENES.map((s, k) => (
            <figure key={s.k} className="lp-scene rv" style={d(k)}>
              <Clip k={s.k} label="作例動画" />
              <figcaption>{s.text}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ⑧ 中間のボタン ＋ ⑨ プランの詳細 */}
      <section className="s" id="pricing">
        <div className="wrap">
          <Eyebrow>Pricing</Eyebrow>
          <SplitH2 parts={[{ text: "One " }, { text: "plan", italic: true }]} />
          <div className="price-card">
            <div className="price-main rv" style={d(0)}>
              <span className="plan">STANDARD PLAN</span>
              <div className="yen">
                ¥{yen(plan.priceInTaxYen)}
                <small>税込</small>
              </div>
              <p className="lp-plan-note">結婚式の大切な4時間を、縦動画と撮影素材で残すプラン</p>
              <Cta />
            </div>
            <div className="specs rv" style={d(1)}>
              {SPECS.map((s, k) => (
                <div key={s.label} className="spec rv" style={d(k)}>
                  <div className="num">
                    {s.num}
                    <i>{s.unit}</i>
                  </div>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ul className="incl">
            {INCLUDED.map((x, k) => (
              <li key={x.label} className="rv" style={d(k)}>
                <Icon>{x.icon}</Icon>
                {x.label}
              </li>
            ))}
          </ul>
          <div className="opts">
            {WCC_EXTRAS.map((e, k) => (
              <div key={e.id} className="opt rv" style={d(k)}>
                <span>{EXTRA_LABEL[e.id] ?? e.name}</span>
                <b>{extraPrice(e)}</b>
              </div>
            ))}
          </div>
          <p className="note">交通費は別途必要です 場所や式場によっては宿泊費がかかる場合があります</p>
          <div className="lp-bespoke rv">
            <span>もっと自由に撮影内容を組み立てたい方へ</span>
            <b>
              BESPOKE PLAN <small>¥{yen(WCC_BESPOKE_PLAN.priceFromInTaxYen)} 税込〜</small>
            </b>
          </div>
        </div>
      </section>

      {/* ⑩ 価値の証明：比較表 */}
      <section className="s light">
        <div className="wrap">
          <Eyebrow>Compare</Eyebrow>
          <h2 className="lp-h2">式場の映像と、それぞれ違う役割</h2>
          <p className="lp-p">式場の映像に代わるものではなく、組み合わせて残せます</p>
          <div className="lp-table-box">
            <table className="lp-table">
              <thead>
                <tr>
                  <td />
                  {COMPARE_HEAD.map((h, k) => (
                    <th key={h} scope="col" className={k === 0 ? "ours" : undefined}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {r.cells.map((c, k) => (
                      <td key={k} className={k === 0 ? "ours" : undefined}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lp-perhour">
            撮影4時間・¥{yen(plan.priceInTaxYen)}（税込）
            <b>1時間あたり ¥{yen(perHour)}</b>
          </p>
        </div>
      </section>

      {/* ⑪ 安心して申し込むために */}
      <section className="s">
        <div className="wrap">
          <Eyebrow>Before you book</Eyebrow>
          <h2 className="lp-h2">相談とお見積もりのあとに、お申し込み</h2>
          <ul className="lp-safe">
            {SAFE.map((s, k) => (
              <li key={s.title} className="rv" style={d(k)}>
                <span className="ic">
                  <Icon>{s.icon}</Icon>
                </span>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </li>
            ))}
          </ul>
          <h3 className="lp-h3">お客様都合のキャンセル料</h3>
          <div className="lp-cancel" role="table" aria-label="挙式日までの日数ごとのキャンセル料">
            {CANCEL.map((c, k) => (
              <div key={c.when} className="lp-bar rv" style={d(k)} role="row">
                <b role="cell">{c.rate}</b>
                <i style={{ height: `${Math.max(c.pct * 1.4, 4)}px` }} aria-hidden="true" />
                <span role="rowheader">{c.when}</span>
              </div>
            ))}
          </div>
          <p className="note">返金は決済と同じ方法で、返金の確定から10営業日以内が目安です</p>
        </div>
      </section>

      {/* ⑫ よくある質問（文言は lib/home-faq.ts が正） */}
      <section className="s light" id="faq">
        <div className="wrap">
          <Eyebrow>FAQ</Eyebrow>
          <SplitH2 parts={[{ text: "Q " }, { text: "&", italic: true }, { text: " A" }]} />
          <div className="faq">
            {HOME_FAQ_GROUPS.map((g) => (
              <div key={g.id} className="faq-col">
                {g.items.map((it) => (
                  <details key={it.q} className="rv" style={d(faqIndex++)}>
                    <summary>
                      {it.q}
                      <i aria-hidden="true" />
                    </summary>
                    <p>{it.a}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⑬ 最後のボタン */}
      <section className="end" id="contact">
        <video
          className="ghost"
          src={`${V}/bg-loop.mp4`}
          poster={`${P}/realmoment-bg-loop.jpg`}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-hidden="true"
        />
        <div className="wrap">
          <Eyebrow>Contact</Eyebrow>
          <SplitH2 parts={[{ text: "Let's " }, { text: "talk", italic: true }]} />
          <ol className="lp-steps">
            {STEPS.map((s, k) => (
              <li key={s.title} className="rv" style={d(k)}>
                <span className="no">{String(k + 1).padStart(2, "0")}</span>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
          <div>
            <SlotsChip month={openMonth} className="slots rv" style={d(3)} />
          </div>
          <Cta className="cta rv" style={d(4)} />
        </div>
      </section>

      {/* ⑭ 追伸 */}
      <section className="s light lp-ps">
        <div className="wrap">
          <p className="rv" style={d(0)}>
            式の日、ふたりはゲストと過ごすだけで大丈夫です
          </p>
          <p className="rv" style={d(1)}>
            撮るのは私たちがやります
          </p>
          <p className="rv" style={d(2)}>
            次の日の朝、ふたりで観る映像を届けます
          </p>
        </div>
      </section>

      <HomeB3Footer />

      <div className="dock">
        <Cta />
      </div>

      <HomeB3Motion rootId={ROOT_ID} />
    </div>
  );
}
