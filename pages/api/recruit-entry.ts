import type { NextApiRequest, NextApiResponse } from 'next'
import { Resend } from 'resend'

// 送信先・送信元・APIキーは /api/contact と同じ環境変数を使う
const TO_EMAIL = process.env.CONTACT_TO || 'hoshi@grayscale.jp'
const FROM_EMAIL = process.env.CONTACT_FROM || 'Grayscale <onboarding@resend.dev>'

const YEARS = ['2027'] as const
const STYLES = ['正社員として応募', '在学中アルバイトとして応募'] as const

interface EntryPayload {
  year?: string
  name?: string
  kana?: string
  school?: string
  department?: string
  email?: string
  phone?: string
  style?: string
  message?: string
  consent?: boolean
  website?: string
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
const isPhone = (v: string) => /^[0-9０-９+\-ー（）() ]{0,30}$/.test(v)

const escapeHtml = (v: string) =>
  v.replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const oneLine = (v: string) => v.replace(/[\r\n]+/g, ' ').trim()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' })
  }

  const body = (req.body || {}) as EntryPayload

  // ハニーポット欄に値があればボットとみなし、送らずに成功を返す
  if (typeof body.website === 'string' && body.website.trim()) {
    return res.status(200).json({ ok: true })
  }

  const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
  const d = {
    year: str(body.year, 4),
    name: oneLine(str(body.name, 60)),
    kana: oneLine(str(body.kana, 60)),
    school: oneLine(str(body.school, 100)),
    department: oneLine(str(body.department, 100)),
    email: oneLine(str(body.email, 200)),
    phone: oneLine(str(body.phone, 30)),
    style: str(body.style, 40),
    message: str(body.message, 2000),
  }

  const valid =
    (YEARS as readonly string[]).includes(d.year) &&
    (STYLES as readonly string[]).includes(d.style) &&
    d.name && d.kana && d.school &&
    isEmail(d.email) && isPhone(d.phone) &&
    body.consent === true

  if (!valid) {
    return res.status(400).json({ ok: false, error: '入力内容を確認してください' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[recruit-entry] RESEND_API_KEY is not set')
    return res.status(500).json({ ok: false, error: 'メール送信の設定が未完了です' })
  }

  const rows: [string, string][] = [
    ['卒業予定', `${d.year}年3月`],
    ['お名前', d.name],
    ['ふりがな', d.kana],
    ['学校名', d.school],
    ['学科・コース', d.department || '（未記入）'],
    ['メール', d.email],
    ['電話番号', d.phone || '（未記入）'],
    ['希望する働き方', d.style],
  ]
  const message = d.message || '（なし）'

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: d.email,
      subject: `【エントリー】${d.year}年3月卒 ${d.name} 様（${d.school}）`,
      text:
        rows.map(([k, v]) => `${k}: ${v}`).join('\n') +
        `\n\n質問・メッセージ:\n${message}\n`,
      html:
        `<div style="font-family:sans-serif;line-height:1.8;color:#1A1712">` +
        rows.map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v)}</p>`).join('') +
        `<hr style="border:none;border-top:1px solid #D3CEC3;margin:16px 0" />` +
        `<p><strong>質問・メッセージ:</strong></p><p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>` +
        `</div>`,
    })

    if (error) {
      console.error('[recruit-entry] Resend error:', error)
      return res.status(502).json({ ok: false, error: '送信に失敗しました' })
    }
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('[recruit-entry] unexpected error:', err)
    return res.status(500).json({ ok: false, error: '送信に失敗しました' })
  }
}
