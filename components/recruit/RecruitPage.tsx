import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'

const YEAR = '2027'
const STYLES = ['正社員として応募', '在学中アルバイトとして応募'] as const
const CONTACT_MAIL = 'hoshi@grayscale.jp'

const DUTIES = [
  { t: 'お客様先への同行・ヒアリング', d: '代表と一緒にお客様先を訪問し、業務の困りごとを伺って議事録にまとめます。' },
  { t: 'SaaSの販売・導入支援', d: 'SmartHR・Google Workspace などのSaaSについて、ご提案・初期設定・操作サポートを担当します。' },
  { t: 'AIを使った業務システムの開発・運用補助', d: '生成AIを活用した業務システムの開発・運用を補助します。AI研修は業務時間内に行います。' },
  { t: '社内事務', d: '書類・経費・売上の整理など、会社の運営に必要な事務を担当します。' },
]

const FLOW = [
  { t: 'エントリー', d: 'このページのフォームから送ってください。' },
  { t: '書類の提出', d: '履歴書（写真貼付）と卒業見込証明書を、後日メールで送っていただきます。送り方はご連絡の際にご案内します。' },
  { t: '書類選考', d: '' },
  { t: '面接', d: '本社事務所（水戸市南町 ゴールデンゲート702）で行います。' },
  { t: '採否のご連絡', d: '面接後2週間以内にご連絡します。複数名をまとめて面接する場合は前後します。' },
]

interface Form {
  year: typeof YEAR
  name: string
  kana: string
  school: string
  department: string
  email: string
  phone: string
  style: string
  message: string
  consent: boolean
  website: string
}
type Errors = Partial<Record<keyof Form, string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const validate = (f: Form): Errors => {
  const e: Errors = {}
  if (!f.name.trim()) e.name = 'お名前を入力してください'
  if (!f.kana.trim()) e.kana = 'ふりがなを入力してください'
  if (!f.school.trim()) e.school = '学校名を入力してください'
  if (!f.email.trim()) e.email = 'メールアドレスを入力してください'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = '正しいメールアドレスを入力してください'
  if (f.phone && !/^[0-9０-９+\-ー（）() ]{0,30}$/.test(f.phone)) e.phone = '電話番号は数字とハイフンで入力してください'
  if (!f.style) e.style = '希望する働き方を選んでください'
  if (!f.consent) e.consent = '個人情報の取り扱いへの同意が必要です'
  return e
}

export default function RecruitPage() {
  const title = `採用情報 ${YEAR}年3月卒 — 株式会社Grayscale`
  const desc = `株式会社Grayscaleの${YEAR}年3月卒業予定の方向け採用ページ。DX導入支援・業務システム開発スタッフを募集しています。`

  const [form, setForm] = useState<Form>({
    year: YEAR, name: '', kana: '', school: '', department: '', email: '', phone: '', style: '', message: '', consent: false, website: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm(p => ({ ...p, [k]: v }))
    if (errors[k]) setErrors(p => ({ ...p, [k]: undefined }))
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const er = validate(form)
    if (Object.keys(er).length) {
      setErrors(er)
      document.getElementById(`rf-${Object.keys(er)[0]}`)?.focus()
      return
    }
    setStatus('submitting')
    try {
      const res = await fetch('/api/recruit-entry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(`status ${res.status}`)
      setStatus('success')
    } catch (err) {
      console.error('[recruit-entry] submit failed:', err)
      setStatus('error')
    }
  }

  const busy = status === 'submitting'
  const err = (k: keyof Form) =>
    errors[k] ? <p className="err" id={`rf-${k}-err`} role="alert">{errors[k]}</p> : null

  const reqs: [string, React.ReactNode][] = [
    ['募集職種', 'DX導入支援・業務システム開発スタッフ'],
    ['対象', `${YEAR}年3月 卒業予定の方`],
    ['雇用形態', '正社員（期間の定めなし・週4日勤務）'],
    ['採用人数', '1名（正社員 または 在学中アルバイトのどちらか）'],
    ['勤務地', <>本社事務所（〒310-0021 茨城県水戸市南町2-4-46 ゴールデンゲート702）<br />および県内のお客様先</>],
    ['勤務日', '週4日（原則 月・火・木・金）'],
    ['勤務時間', <>9:00〜17:30（休憩60分・実働7.5時間）<br /><span className="note">お客様先への訪問などにより、日によって前後します</span></>],
    ['給与', <>月給 170,000円<br /><span className="note">基本給 160,000円 ＋ 昼食手当 10,000円</span></>],
    ['通勤手当', '実費支給（上限 月20,000円）'],
    ['賞与・昇給', '賞与は業績により支給／昇給あり'],
    ['時間外労働', '発生した場合は全額支給'],
    ['休日', '水・土・日・祝日、年末年始、夏季休暇'],
    ['年間休日', '172日'],
    ['年次有給休暇', '入社6か月後に10日'],
    ['試用期間', '3か月（期間中の条件変更なし）'],
    ['保険', '健康保険・厚生年金・雇用保険・労災保険'],
    ['退職金・寮', 'なし'],
    ['その他', 'PC貸与／AI研修（業務時間内）／業務に慣れた後はフレックス・リモート勤務も可'],
    ['必須条件', '特になし（普通自動車免許があれば尚可）'],
    ['会社説明会', '実施しません。質問はメールでいつでも受け付けています'],
    ['入社予定日', <>2027年4月1日<br /><span className="note">相談により前倒しも可</span></>],
  ]

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://www.grayscale.jp/recruit/${YEAR}`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="recruit">
        <div className="shell">

          <header className="masthead">
            <Link href="/" className="brand-link">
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
              <span className="brand-name"><b>Gray</b><em>scale</em></span>
            </Link>
            <span className="label">{YEAR}年3月卒業予定の方へ</span>
          </header>

          <section className="hero">
            <div className="label">RECRUITMENT — {YEAR}·03</div>
            <h1 className="title">
              <span className="nw">DX導入支援・</span><br />
              <span className="nw">業務システム</span><span className="nw">開発スタッフ</span>
            </h1>
            <div className="divider" />
            <p className="lede">
              茨城の中小企業に通い、紙やExcelで回っている仕事を、SaaSとAIを使って軽くする会社です。2人目のメンバーとして、代表と一緒にお客様先へ行き、仕事を覚えていく方を募集しています。
            </p>
            <a className="cta" href="#entry">エントリーする<span aria-hidden>→</span></a>
          </section>

          <section className="block">
            <div className="label">仕事内容</div>
            <ul className="duties">
              {DUTIES.map(x => (
                <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p></li>
              ))}
            </ul>
          </section>

          <section className="block">
            <div className="label">募集要項</div>
            <dl className="reqs">
              {reqs.map(([k, v]) => (
                <div className="row" key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </section>

          <section className="block">
            <div className="label">在学中アルバイト</div>
            <dl className="reqs">
              <div className="row"><dt>時給</dt><dd>1,200円（交通費支給）</dd></div>
              <div className="row"><dt>日程</dt><dd>放課後と長期休みが中心です。週2日・1日3時間〜で、相談のうえ決めます。</dd></div>
            </dl>
          </section>

          <section className="block">
            <div className="label">選考の流れ</div>
            <ol className="flow">
              {FLOW.map((x, i) => (
                <li key={x.t}>
                  <span className="n">0{i + 1}</span>
                  <div><h3>{x.t}</h3>{x.d && <p>{x.d}</p>}</div>
                </li>
              ))}
            </ol>
          </section>

          <section className="block entry" id="entry">
            <div className="label">ENTRY</div>
            <h2 className="entry-title">エントリーフォーム</h2>

            {status === 'success' ? (
              <div className="done" role="status">
                <p className="done-title">エントリーを受け付けました。</p>
                <p>
                  内容を確認のうえ、{CONTACT_MAIL} から {form.email} あてにご連絡します。<br />
                  履歴書（写真貼付）と卒業見込証明書は、そのメールでご案内する方法でお送りください。
                </p>
                <p className="note">連絡が届かない場合は、お手数ですが <a href={`mailto:${CONTACT_MAIL}`}>{CONTACT_MAIL}</a> までお知らせください。</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="field">
                  <label htmlFor="rf-name">お名前 <span className="req">必須</span></label>
                  <input id="rf-name" type="text" autoComplete="name" maxLength={60} value={form.name} disabled={busy}
                    onChange={e => set('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby="rf-name-err" placeholder="水戸 花子" />
                  {err('name')}
                </div>

                <div className="field">
                  <label htmlFor="rf-kana">ふりがな <span className="req">必須</span></label>
                  <input id="rf-kana" type="text" maxLength={60} value={form.kana} disabled={busy}
                    onChange={e => set('kana', e.target.value)} aria-invalid={!!errors.kana} aria-describedby="rf-kana-err" placeholder="みと はなこ" />
                  {err('kana')}
                </div>

                <div className="field">
                  <label htmlFor="rf-school">学校名 <span className="req">必須</span></label>
                  <input id="rf-school" type="text" list="rf-schools" maxLength={100} value={form.school} disabled={busy}
                    onChange={e => set('school', e.target.value)} aria-invalid={!!errors.school} aria-describedby="rf-school-err" />
                  <datalist id="rf-schools">
                    <option value="水戸デジタル専門カレッジ" />
                    <option value="水戸ビジネス＆ホスピタリティ専門カレッジ" />
                  </datalist>
                  {err('school')}
                </div>

                <div className="field">
                  <label htmlFor="rf-department">学科・コース <span className="opt">任意</span></label>
                  <input id="rf-department" type="text" maxLength={100} value={form.department} disabled={busy}
                    onChange={e => set('department', e.target.value)} />
                </div>

                <div className="field">
                  <label htmlFor="rf-email">メールアドレス <span className="req">必須</span></label>
                  <input id="rf-email" type="email" autoComplete="email" maxLength={200} value={form.email} disabled={busy}
                    onChange={e => set('email', e.target.value)} aria-invalid={!!errors.email} aria-describedby="rf-email-err" placeholder="your@email.com" />
                  {err('email')}
                </div>

                <div className="field">
                  <label htmlFor="rf-phone">電話番号 <span className="opt">任意</span></label>
                  <input id="rf-phone" type="tel" autoComplete="tel" maxLength={30} value={form.phone} disabled={busy}
                    onChange={e => set('phone', e.target.value)} aria-invalid={!!errors.phone} aria-describedby="rf-phone-err" />
                  {err('phone')}
                </div>

                <fieldset className="field" disabled={busy} aria-describedby="rf-style-err">
                  <legend>希望する働き方 <span className="req">必須</span></legend>
                  <div className="choices">
                    {STYLES.map((s, i) => (
                      <label key={s} className="choice">
                        <input id={i === 0 ? 'rf-style' : undefined} type="radio" name="style" value={s}
                          checked={form.style === s} onChange={() => set('style', s)} />
                        {s}
                      </label>
                    ))}
                  </div>
                  <p className="note">採用は1名で、正社員か在学中アルバイトのどちらかです。</p>
                  {err('style')}
                </fieldset>

                <div className="field">
                  <label htmlFor="rf-message">質問・メッセージ <span className="opt">任意</span></label>
                  <textarea id="rf-message" rows={5} maxLength={2000} value={form.message} disabled={busy}
                    onChange={e => set('message', e.target.value)} placeholder="聞いてみたいことがあれば、気軽に書いてください。" />
                </div>

                <div className="hp" aria-hidden="true">
                  <label htmlFor="rf-website">website</label>
                  <input id="rf-website" type="text" tabIndex={-1} autoComplete="off" value={form.website}
                    onChange={e => set('website', e.target.value)} />
                </div>

                <div className="privacy">
                  <p className="privacy-title">個人情報の取り扱い</p>
                  <p>
                    ご入力いただいた個人情報は、採用選考とそのためのご連絡にのみ使います。法令に基づく場合を除き、ご本人の同意なく第三者に提供することはありません。個人情報についてのお問い合わせは {CONTACT_MAIL} までご連絡ください。
                  </p>
                  <label className="choice consent">
                    <input id="rf-consent" type="checkbox" checked={form.consent} disabled={busy}
                      onChange={e => set('consent', e.target.checked)} aria-describedby="rf-consent-err" />
                    個人情報の取り扱いに同意します
                  </label>
                  {err('consent')}
                </div>

                <button type="submit" className="submit" disabled={busy}>
                  {busy ? '送信中…' : 'エントリーする'}<span aria-hidden>→</span>
                </button>
                {status === 'error' && (
                  <p className="err" role="alert">
                    送信できませんでした。お手数ですが <a href={`mailto:${CONTACT_MAIL}`}>{CONTACT_MAIL}</a> まで直接ご連絡ください。
                  </p>
                )}
              </form>
            )}
          </section>

          <section className="block">
            <div className="label">お問い合わせ</div>
            <div className="cta-row">
              <div className="cta-label">メール</div>
              <a className="cta-link" href={`mailto:${CONTACT_MAIL}`}>{CONTACT_MAIL}</a>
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
          padding: 72px 24px 64px;
          display: flex;
          justify-content: center;
        }
        .shell { width: 100%; max-width: 720px; display: flex; flex-direction: column; gap: 80px; }

        .masthead { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
        .masthead :global(.brand-link) { display: inline-flex; align-items: center; gap: 14px; text-decoration: none; color: inherit; }
        .brand-name { font-family: var(--font-grotesk); font-size: 22px; letter-spacing: -0.01em; }
        .brand-name b { font-weight: 600; }
        .brand-name em { font-style: normal; font-weight: 400; color: var(--gray-500); }

        .label {
          font-family: var(--font-mono-dc); font-size: 11px; letter-spacing: 0.22em;
          color: var(--gray-500); text-transform: uppercase;
        }
        .block { display: flex; flex-direction: column; gap: 24px; }

        .hero { display: flex; flex-direction: column; gap: 20px; }
        .title {
          font-family: var(--font-mincho); font-weight: 600; font-size: clamp(32px, 6vw, 56px);
          letter-spacing: 0.06em; line-height: 1.35; margin: 0;
        }
        .nw { display: inline-block; }
        .divider { width: 48px; height: 2px; background: var(--brass-500); margin: 6px 0 2px; }
        .lede { font-size: 17px; line-height: 2; color: var(--gray-700); max-width: 600px; margin: 0; }
        .cta {
          align-self: flex-start; margin-top: 12px; display: inline-flex; align-items: center; gap: 14px;
          background: var(--ink); color: var(--blanc); text-decoration: none; border-radius: 2px;
          padding: 16px 32px; font-size: 15px; font-weight: 500; letter-spacing: 0.12em;
          transition: background 220ms ease;
        }
        .cta:hover { background: var(--gray-800); }

        .duties { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--gray-300); }
        .duties li { display: grid; grid-template-columns: 1.1fr 1.4fr; gap: 32px; padding: 20px 0; border-bottom: 1px solid var(--gray-200); }
        .duties h3, .flow h3 {
          font-family: var(--font-mincho); font-weight: 500; font-size: 18px; letter-spacing: 0.06em; line-height: 1.5; margin: 0;
        }
        .duties p, .flow p { font-size: 15px; line-height: 1.95; color: var(--gray-600); margin: 0; }

        .reqs { margin: 0; border-top: 1px solid var(--gray-300); }
        .row { display: grid; grid-template-columns: 140px 1fr; gap: 24px; padding: 16px 0; border-bottom: 1px solid var(--gray-200); }
        .row dt { font-size: 13px; color: var(--gray-500); letter-spacing: 0.06em; padding-top: 2px; }
        .row dd { margin: 0; font-size: 15px; line-height: 1.9; }
        .note { font-size: 13px; color: var(--gray-500); line-height: 1.8; }

        .flow { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--gray-300); }
        .flow li { display: grid; grid-template-columns: 48px 1fr; gap: 16px; padding: 18px 0; border-bottom: 1px solid var(--gray-200); }
        .flow .n { font-family: var(--font-mono-dc); font-size: 13px; color: var(--gray-400); padding-top: 4px; }
        .flow li div { display: flex; flex-direction: column; gap: 6px; }

        .entry { padding: 48px 40px; background: var(--pure-white); border: 1px solid var(--gray-200); border-radius: 10px; }
        .entry-title { font-family: var(--font-mincho); font-weight: 500; font-size: 28px; letter-spacing: 0.08em; margin: 0; }
        form { display: flex; flex-direction: column; gap: 28px; }
        .field { display: flex; flex-direction: column; gap: 10px; border: none; padding: 0; margin: 0; min-width: 0; }
        .field label, .field legend { font-size: 14px; font-weight: 500; letter-spacing: 0.06em; padding: 0; }
        .req, .opt { font-size: 11px; font-weight: 400; letter-spacing: 0.08em; margin-left: 8px; }
        .req { color: var(--brass-600); }
        .opt { color: var(--gray-400); }
        input[type='text'], input[type='email'], input[type='tel'], textarea {
          width: 100%; box-sizing: border-box; font: inherit; font-size: 16px; color: var(--ink);
          background: var(--blanc); border: 1px solid var(--gray-300); border-radius: 4px; padding: 12px 14px;
          transition: border-color 160ms ease;
        }
        textarea { resize: vertical; line-height: 1.8; }
        input:focus, textarea:focus { outline: none; border-color: var(--brass-500); box-shadow: 0 0 0 3px rgba(155, 123, 69, 0.2); }
        input[aria-invalid='true'] { border-color: var(--brass-600); }
        .choices { display: flex; flex-wrap: wrap; gap: 10px 24px; }
        .choice { display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 400; cursor: pointer; }
        .choice input { width: 18px; height: 18px; accent-color: var(--ink); margin: 0; }
        .err { color: var(--brass-700); font-size: 13px; line-height: 1.7; margin: 0; }
        .err a { color: inherit; }
        .hp { position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden; }

        .privacy { display: flex; flex-direction: column; gap: 12px; padding: 20px; background: var(--blanc); border-radius: 4px; }
        .privacy-title { font-size: 13px; font-weight: 500; letter-spacing: 0.06em; margin: 0; }
        .privacy p { font-size: 13px; line-height: 1.9; color: var(--gray-600); margin: 0; }
        .consent { font-size: 14px; }

        .submit {
          align-self: flex-start; display: inline-flex; align-items: center; gap: 14px; cursor: pointer;
          background: var(--ink); color: var(--blanc); border: none; border-radius: 2px;
          padding: 16px 40px; font: inherit; font-size: 15px; font-weight: 500; letter-spacing: 0.12em;
          transition: background 220ms ease;
        }
        .submit:hover { background: var(--gray-800); }
        .submit:disabled { opacity: 0.5; cursor: default; }

        .done { display: flex; flex-direction: column; gap: 14px; }
        .done-title { font-family: var(--font-mincho); font-weight: 500; font-size: 22px; letter-spacing: 0.06em; margin: 0; }
        .done p { font-size: 15px; line-height: 2; margin: 0; }
        .done a { color: var(--ink); }

        .cta-row { display: grid; grid-template-columns: 140px 1fr; gap: 24px; align-items: baseline; }
        .cta-label { font-size: 13px; color: var(--gray-500); letter-spacing: 0.06em; }
        .cta-link {
          font-family: var(--font-grotesk); font-size: 22px; letter-spacing: 0.02em; color: var(--ink);
          text-decoration: none; border-bottom: 1px solid var(--gray-300); padding-bottom: 2px; width: fit-content;
          transition: border-color 220ms ease, color 220ms ease;
        }
        .cta-link:hover { color: var(--brass-600); border-bottom-color: var(--brass-500); }

        .foot {
          display: flex; flex-wrap: wrap; gap: 10px; align-items: center; font-size: 12px; color: var(--gray-500);
          padding-top: 40px; border-top: 1px solid var(--gray-200);
        }
        .foot-sep { color: var(--gray-300); }

        @media (max-width: 560px) {
          .recruit { padding: 40px 20px 48px; }
          .shell { gap: 56px; }
          .duties li, .row, .cta-row { grid-template-columns: 1fr; gap: 6px; }
          .entry { padding: 32px 20px; }
        }
      `}</style>
    </>
  )
}
