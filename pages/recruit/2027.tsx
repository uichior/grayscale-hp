import Head from 'next/head'
import Link from 'next/link'

const TITLE = '採用情報 2027 — 株式会社Grayscale'
const DESC = '株式会社Grayscaleの2027年3月卒向け採用ページ。DX導入支援ポジション。'

export default function Recruit2027() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.grayscale.jp/recruit/2027" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <main className="recruit">
        <div className="shell">

          <header className="masthead">
            <Link href="/" className="brand">
              <svg viewBox="0 0 120 120" width="36" height="36" aria-hidden>
                <defs>
                  <clipPath id="gs-r"><rect x="4" y="4" width="112" height="112" rx="8" /></clipPath>
                </defs>
                <g clipPath="url(#gs-r)">
                  <rect x="4" y="4" width="22.4" height="112" fill="#1A1712" />
                  <rect x="26.4" y="4" width="22.4" height="112" fill="#544E43" />
                  <rect x="48.8" y="4" width="22.4" height="112" fill="#938C7E" />
                  <rect x="71.2" y="4" width="22.4" height="112" fill="#C7C2B7" />
                  <rect x="93.6" y="4" width="22.4" height="112" fill="#F4F1EA" />
                </g>
                <rect x="4.5" y="4.5" width="111" height="111" rx="7.5" fill="none" stroke="#1A1712" strokeOpacity={0.16} />
              </svg>
              <span className="brand-name">
                <b>Gray</b><em>scale</em>
              </span>
            </Link>
            <div className="eyebrow">N° 2027·03 — RECRUITMENT</div>
          </header>

          <section className="hero">
            <div className="label">採用職種</div>
            <h1 className="title">DX導入支援</h1>
            <div className="divider" />
            <p className="lede">
              代表に同行してお客様先でヒアリング・議事録を担当。SmartHR・Google Workspace などSaaSの販売と初期設定、AIを活用した業務システムの開発・運用補助、社内事務を一通り担当します。
            </p>

            <div className="duties">
              <div className="duties-label">主な業務内容</div>
              <ul className="duties-list">
                <li>
                  <h3>お客様先への同行・ヒアリング</h3>
                  <p>代表と一緒にお客様先を訪問し、業務の困りごとを伺って議事録にまとめます。</p>
                </li>
                <li>
                  <h3>SaaSの販売・導入支援</h3>
                  <p>SmartHR・Google Workspace などのSaaSについて、ご提案・初期設定・操作サポートを担当します。</p>
                </li>
                <li>
                  <h3>AIを使った業務システムの開発・運用補助</h3>
                  <p>生成AIを活用した業務システムの開発・運用を補助。AI研修は業務時間内に実施します。</p>
                </li>
                <li>
                  <h3>社内事務</h3>
                  <p>書類・経費・売上の整理など、会社運営に必要な事務を担当します。</p>
                </li>
              </ul>
            </div>
          </section>

          <section className="status">
            <div className="status-label">STATUS</div>
            <h2 className="status-text">
              ただいま、採用ページを準備しています。
            </h2>
            <p className="status-sub">
              詳しい求人要項と応募フォームは、2026年12月中旬の公開を予定しています。<br />
              ご関心をお寄せいただいた方は、まずはメールにてお問い合わせください。
            </p>
          </section>

          <section className="cta">
            <div className="cta-row">
              <div className="cta-label">お問い合わせ</div>
              <a className="cta-link" href="mailto:hoshi@grayscale.jp?subject=%E6%8E%A1%E7%94%A8%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%EF%BC%882027%E5%8D%92%EF%BC%89">
                hoshi@grayscale.jp
              </a>
            </div>
            <div className="cta-row">
              <div className="cta-label">電話</div>
              <a className="cta-link" href="tel:08010117531">080-1011-7531</a>
            </div>
          </section>

          <footer className="foot">
            <div>株式会社Grayscale</div>
            <div className="foot-sep">·</div>
            <div>〒310-0021 茨城県水戸市南町2-4-46 ゴールデンゲート702</div>
          </footer>

        </div>
      </main>

      <style jsx>{`
        .recruit {
          min-height: 100vh;
          background: var(--blanc);
          color: var(--ink);
          font-family: var(--font-kaku);
          font-feature-settings: 'palt' 1;
          padding: 96px 24px 64px;
          display: flex;
          justify-content: center;
        }
        .shell {
          width: 100%;
          max-width: 720px;
          display: flex;
          flex-direction: column;
          gap: 88px;
        }

        .masthead {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .brand {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
          color: inherit;
        }
        .brand-name {
          font-family: var(--font-grotesk);
          font-size: 22px;
          letter-spacing: -0.01em;
        }
        .brand-name b { font-weight: 600; }
        .brand-name em {
          font-style: normal;
          font-weight: 400;
          color: var(--gray-500);
        }
        .eyebrow {
          font-family: var(--font-mono-dc);
          font-size: 11px;
          letter-spacing: 0.22em;
          color: var(--gray-500);
          text-transform: uppercase;
        }

        .hero { display: flex; flex-direction: column; gap: 20px; }
        .label {
          font-family: var(--font-mono-dc);
          font-size: 11px;
          letter-spacing: 0.22em;
          color: var(--gray-500);
          text-transform: uppercase;
        }
        .title {
          font-family: var(--font-mincho);
          font-weight: 600;
          font-size: clamp(44px, 8vw, 76px);
          letter-spacing: 0.08em;
          line-height: 1.2;
          margin: 0;
        }
        .divider {
          width: 48px;
          height: 2px;
          background: var(--brass-500);
          margin: 6px 0 2px;
        }
        .lede {
          font-family: var(--font-kaku);
          font-size: 17px;
          line-height: 2;
          color: var(--gray-700);
          max-width: 580px;
          font-weight: 400;
        }

        .duties {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-top: 40px;
          padding-top: 32px;
          border-top: 1px dashed var(--gray-300);
        }
        .duties-label {
          font-family: var(--font-mono-dc);
          font-size: 11px;
          letter-spacing: 0.22em;
          color: var(--gray-500);
          text-transform: uppercase;
        }
        .duties-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .duties-list li {
          display: grid;
          grid-template-columns: 1.1fr 1.4fr;
          gap: 32px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--gray-200);
        }
        .duties-list li:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .duties-list h3 {
          font-family: var(--font-mincho);
          font-weight: 500;
          font-size: 18px;
          letter-spacing: 0.06em;
          line-height: 1.5;
          margin: 0;
          color: var(--ink);
        }
        .duties-list p {
          font-family: var(--font-kaku);
          font-size: 15px;
          line-height: 1.95;
          color: var(--gray-600);
          margin: 0;
          font-weight: 400;
        }

        .status {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 40px 0 36px;
          border-top: 1px solid var(--gray-200);
          border-bottom: 1px solid var(--gray-200);
        }
        .status-label {
          font-family: var(--font-mono-dc);
          font-size: 11px;
          letter-spacing: 0.22em;
          color: var(--gray-500);
          text-transform: uppercase;
        }
        .status-text {
          font-family: var(--font-mincho);
          font-weight: 500;
          font-size: clamp(22px, 3.2vw, 28px);
          letter-spacing: 0.06em;
          line-height: 1.6;
          margin: 0;
        }
        .status-sub {
          font-size: 15px;
          line-height: 2;
          color: var(--gray-600);
          margin: 0;
        }

        .cta {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .cta-row {
          display: grid;
          grid-template-columns: 140px 1fr;
          gap: 24px;
          align-items: baseline;
        }
        .cta-label {
          font-family: var(--font-mono-dc);
          font-size: 11px;
          letter-spacing: 0.22em;
          color: var(--gray-500);
          text-transform: uppercase;
        }
        .cta-link {
          font-family: var(--font-grotesk);
          font-size: 22px;
          letter-spacing: 0.02em;
          color: var(--ink);
          text-decoration: none;
          border-bottom: 1px solid var(--gray-300);
          padding-bottom: 2px;
          transition: border-color 220ms ease, color 220ms ease;
          display: inline-block;
          width: fit-content;
        }
        .cta-link:hover {
          color: var(--brass-600);
          border-bottom-color: var(--brass-500);
        }

        .foot {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          align-items: center;
          font-family: var(--font-kaku);
          font-size: 12px;
          color: var(--gray-500);
          padding-top: 40px;
          border-top: 1px solid var(--gray-200);
        }
        .foot-sep { color: var(--gray-300); }

        @media (max-width: 560px) {
          .recruit { padding: 56px 20px 48px; }
          .shell { gap: 56px; }
          .cta-row { grid-template-columns: 1fr; gap: 6px; }
          .duties-list li { grid-template-columns: 1fr; gap: 10px; }
        }
      `}</style>
    </>
  )
}
