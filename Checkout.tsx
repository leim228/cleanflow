import { useEffect, useState } from 'react';
import {
  QrCode, Banknote, X, ShieldCheck, Check, Loader2, Info,
  Copy, Clock, MapPin, CalendarDays, Upload, Camera, AlertCircle,
} from 'lucide-react';
import { paymentById, type PaymentMethodId, type PayTiming } from './seller';

const PAY_ICONS: Record<PaymentMethodId, typeof QrCode> = {
  sbp: QrCode,
  cash: Banknote,
};

export type CheckoutOrder = {
  id: string;
  price: number;
  currency: string;
  minutes: number;
  brand: string;
  contact: string;
  payments: PaymentMethodId[];
  /** Когда продавец хочет получить деньги. */
  payWhen?: PayTiming;
  /** Телефон и банк для перевода — могут отличаться от контакта. */
  payPhone?: string;
  payBank?: string;
  address?: string;
  date?: string;
  slot?: string;
};

type Props = CheckoutOrder & {
  onClose: () => void;
  /** Выбрала способ (наличные при встрече) — заказ принят, оплата позже. */
  onChosen?: (method: PaymentMethodId) => void;
  /** Скриншот перевода отправлен продавцу на проверку. */
  onProofSent?: (method: PaymentMethodId, image: string, note?: string) => void;
};

type Stage = 'choose' | 'sbp-transfer' | 'sbp-proof' | 'sent' | 'done';

function fmtDate(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
}

export default function Checkout({
  id,
  price,
  currency,
  minutes,
  brand,
  contact,
  payments,
  payWhen = 'any',
  payPhone,
  payBank,
  address,
  date,
  slot,
  onClose,
  onChosen,
  onProofSent,
}: Props) {
  // «При встрече» — отдельная механика: оплата после уборки.
  const meetOnly = payWhen === 'meet';
  // Оплата только сейчас (СБП) — продавец не принимает оплату при встрече.
  const nowOnly = payWhen === 'now';

  // Список способов на экране выбора с учётом настройки продавца.
  const options = meetOnly
    ? payments.filter((p) => p !== 'sbp') // при встрече: наличные (и всё, что не СБП-онлайн)
    : payments;
  // Если продавец принимает наличных нет — при встрече платим переводом по номеру.
  const meetOptions: PaymentMethodId[] = payments.includes('cash') ? ['cash', 'sbp'] : ['sbp'];

  const [method, setMethod] = useState<PaymentMethodId | null>(options[0] ?? null);
  const [stage, setStage] = useState<Stage>('choose');
  const [copied, setCopied] = useState(false);
  const [proofImage, setProofImage] = useState<string | undefined>(undefined);
  const [proofNote, setProofNote] = useState('');

  const phone = payPhone || contact;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && stage !== 'sent') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, stage]);

  function onProofFile(file?: File) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setProofImage(typeof reader.result === 'string' ? reader.result : undefined);
    reader.readAsDataURL(file);
  }

  function start() {
    if (!method || stage !== 'choose') return;
    if (method === 'cash') {
      // Наличные при встрече: заказ принят, деньги позже.
      onChosen?.('cash');
      setStage('done');
      return;
    }
    setProofImage(undefined);
    setProofNote('');
    setStage('sbp-transfer');
  }

  function sendProof() {
    if (!proofImage || !method) return;
    onProofSent?.(method, proofImage, proofNote.trim() || undefined);
    setStage('sent');
  }

  function copyPhone() {
    const digits = phone.replace(/[^\d+]/g, '');
    navigator.clipboard?.writeText(digits).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  const sum = `${currency}${price.toLocaleString('ru-RU')}`;

  return (
    <div className="checkout-backdrop" role="dialog" aria-modal="true" aria-label="Оплата">
      <div className="checkout">
        <button
          className="checkout-x"
          onClick={onClose}
          aria-label="Закрыть"
          disabled={stage === 'sent'}
        >
          <X size={18} />
        </button>

        {stage === 'done' ? (
          <div className="checkout-done">
            <span className="done-mark"><Check size={30} strokeWidth={3} /></span>
            <h3>Заказ {id} принят</h3>
            <p className="hint">
              Наличные {sum} — передайте клинеру после уборки
            </p>
            <p className="checkout-contact">
              {brand} свяжется с вами: <b>{contact}</b>
            </p>
            <button className="btn btn-primary" onClick={onClose}>Готово</button>
          </div>
        ) : stage === 'sent' ? (
          <div className="checkout-done" data-testid="checkout-sent">
            <span className="done-mark sent"><Upload size={26} strokeWidth={2.5} /></span>
            <h3>Скриншот отправлен продавцу</h3>
            <p className="hint">
              {paymentById(method!)?.name} · {sum}. Как только продавец проверит
              перевод, статус заказа изменится на «Оплачен».
            </p>
            {proofImage && (
              <img src={proofImage} alt="Отправленный скриншот" className="proof-image small" />
            )}
            <p className="checkout-contact">
              {brand} свяжется с вами: <b>{contact}</b>
            </p>
            <button className="btn btn-primary" onClick={onClose}>Понятно</button>
          </div>
        ) : stage === 'sbp-transfer' || stage === 'sbp-proof' ? (
          <div className="checkout-sbp" data-testid="checkout-sbp">
            <div className="sbp-head">
              <span className="sbp-badge"><QrCode size={13} /> Переведите {sum}</span>
              <h3>{meetOnly ? 'Оплата при встрече по СБП' : 'Оплата по СБП'}</h3>
              <p className="hint">
                Переведите деньги на номер и приложите скриншот перевода —
                продавец подтвердит оплату.
              </p>
            </div>

            <div className="sbp-phone">
              <div>
                <small>Перевод по номеру</small>
                <b data-testid="sbp-phone">{phone}</b>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={copyPhone}>
                {copied ? <><Check size={14} /> Скопировано</> : <><Copy size={14} /> Копировать</>}
              </button>
            </div>
            <div className="sbp-sum">
              Банк получателя <b>{payBank || 'любой банк'}</b> · сумма <b>{sum}</b>
            </div>

            <div className="sbp-proof" data-testid="sbp-proof">
              <span className="label"><Camera size={13} /> Скриншот перевода</span>
              <label className="ff">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => onProofFile(e.target.files?.[0])}
                  data-testid="sbp-proof-file"
                />
              </label>
              {proofImage && (
                <img src={proofImage} alt="Предпросмотр скриншота" className="proof-image small" />
              )}
              <input
                className="sbp-proof-note"
                value={proofNote}
                onChange={(e) => setProofNote(e.target.value)}
                placeholder="Комментарий (необязательно): перевёл 600 ₽ в 14:05"
                data-testid="sbp-proof-note"
              />
              <button
                className="btn btn-primary"
                disabled={!proofImage}
                onClick={sendProof}
                data-testid="sbp-proof-send"
              >
                <Upload size={16} /> Отправить подтверждение продавцу
              </button>
              <p className="checkout-demo">
                <Info size={12} /> Пока продавец не подтвердит скриншот, заказ не считается оплаченным.
              </p>
            </div>

            <div className="sbp-track" data-testid="sbp-track">
              <span className="sbp-track-item done">
                <Check size={12} /> Реквизиты получены
              </span>
              <span className="sbp-track-line" />
              <span className={`sbp-track-item ${proofImage ? 'active' : ''}`}>
                {proofImage ? <Loader2 size={12} className="spin" /> : <Clock size={12} />} Скриншот перевода
              </span>
              <span className="sbp-track-line" />
              <span className="sbp-track-item">
                <ShieldCheck size={12} /> Подтверждение продавца
              </span>
            </div>
          </div>
        ) : (
          <>
            <div className="checkout-head">
              <span className="checkout-badge">
                {meetOnly ? <><Banknote size={13} /> Оплата после уборки</> : <><ShieldCheck size={13} /> Безопасная оплата</>}
              </span>
              <h3>{meetOnly ? 'Оплата при встрече' : 'Оплата уборки'}</h3>
              <div className="checkout-sum">
                {sum}
                <span>≈ {Math.round(minutes)} мин работы</span>
              </div>
              {(address || date || slot) && (
                <ul className="checkout-when">
                  {address && <li><MapPin size={13} /> {address}</li>}
                  {date && <li><CalendarDays size={13} /> {fmtDate(date)}</li>}
                  {slot && <li><Clock size={13} /> {slot}</li>}
                </ul>
              )}
            </div>

            <div className="checkout-body">
              <span className="label">
                {meetOnly ? 'Чем удобнее рассчитаться после уборки?' : 'Выберите способ оплаты'}
              </span>
              {meetOnly && (
                <p className="checkout-timing">
                  <AlertCircle size={13} /> {brand} просит оплату при встрече — деньги передаёте
                  после уборки.
                </p>
              )}
              {nowOnly && (
                <p className="checkout-timing">
                  <AlertCircle size={13} /> {brand} просит предоплату по СБП до начала уборки.
                </p>
              )}
              {(meetOnly ? meetOptions : options).length === 0 ? (
                <p className="checkout-empty">
                  Продавец не указал способы оплаты. Свяжитесь с ним: <b>{contact}</b>
                </p>
              ) : (
                <div className="pay-list" role="radiogroup" aria-label="Способ оплаты">
                  {(meetOnly ? meetOptions : options).map((mid) => {
                    const p = paymentById(mid);
                    if (!p) return null;
                    const Icon = PAY_ICONS[mid] ?? QrCode;
                    const on = method === mid;
                    return (
                      <button
                        key={mid}
                        className={`pay-item ${on ? 'on' : ''}`}
                        onClick={() => setMethod(mid)}
                        role="radio"
                        aria-checked={on}
                        data-testid={`pay-${mid}`}
                      >
                        <span className="pay-ico"><Icon size={19} strokeWidth={1.8} /></span>
                        <span className="pay-text">
                          <b>{p.name}</b>
                          <small>
                            {meetOnly && mid === 'sbp'
                              ? 'перевод по номеру после уборки'
                              : meetOnly && mid === 'cash'
                                ? 'передать наличными клинеру'
                                : p.note}
                          </small>
                        </span>
                        <span className={`pay-radio ${on ? 'on' : ''}`}>
                          {on && <Check size={12} strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="checkout-foot">
              <button
                className="btn btn-primary checkout-pay"
                disabled={!method || stage !== 'choose'}
                onClick={start}
                data-testid="pay-confirm"
              >
                {method === 'cash' ? (
                  <>Оставил(а) наличные на {sum}</>
                ) : (
                  <>Перевести {sum} по СБП</>
                )}
              </button>
              <p className="checkout-demo">
                <Info size={12} /> Демо-режим: реальные платежи подключаются на сервере.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
