import { useEffect, useMemo, useState } from 'react';
import {
  Store, Sparkles, Copy, Check, ExternalLink, ChevronLeft,
  QrCode, Banknote, Info, Clock, MapPin, CalendarDays, Phone,
  Inbox, X, BadgeCheck, AlertCircle, ClipboardList, MessageSquare, Wallet,
} from 'lucide-react';
import {
  PAYMENTS, PAY_TIMINGS, DEAL_MODES, DEFAULT_SELLER, DEFAULT_SPEED, buildBuyerLink,
  type SellerConfig, type PaymentMethodId,
} from './seller';
import { loadOrders, updateOrder, subscribeOrders, syncOrders, type Order } from './orders';
import './styles.css';

const PAY_ICONS: Record<PaymentMethodId, typeof QrCode> = {
  sbp: QrCode,
  cash: Banknote,
};

const STATUS_TEXT: Record<Order['status'], string> = {
  requested: 'Требуется ваше решение',
  offers: 'Ждём выбора покупателя',
  confirmed: 'Принят · ждём перевод',
  'awaiting-proof': 'Проверьте скриншот перевода',
  paid: 'Оплачен · подтверждён',
  declined: 'Отклонён',
  cancelled: 'Отменён покупателем',
};

function fmtDate(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
}


const CURRENCIES = ['₽', '₹', '$', '€', '₸', '₽ (BYN)'];


function fmtMin(min: number): string {
  const m = Math.round(min);
  if (m < 60) return `${m} мин`;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return rest ? `${h} ч ${rest} мин` : `${h} ч`;
}

/** Полный состав заказа: что убираем, адрес, контакты, пожелания. */
function OrderDetails({ o, effMinutes, effPrice }: { o: Order; effMinutes: number; effPrice: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="order-details-box" data-testid={`details-${o.id}`}>
      <button
        className="order-details-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        data-testid={`details-toggle-${o.id}`}
      >
        <ClipboardList size={14} />
        {open ? 'Свернуть состав заказа' : `Показать состав заказа (${o.summary.length})`}
      </button>
      {open && (
        <div className="order-details-list">
          {o.summary.map((s) => (
            <div className="order-details-group" key={s.label}>
              <div className="order-details-row">
                <span><b className="grp">{s.label}</b></span>
                <b>{fmtMin(s.min)}</b>
              </div>
              {s.lines?.map((l) => (
                <div className="order-details-row sub" key={s.label + l.label}>
                  <span>{l.label}</span>
                  <b>{fmtMin(l.min)}</b>
                </div>
              ))}
            </div>
          ))}
          <div className="order-details-row total">
            <span>Итого работа</span>
            <b>≈ {fmtMin(effMinutes)}</b>
          </div>
          {o.address && (
            <div className="order-details-row"><MapPin size={12} /> <span className="wrap">{o.address}</span></div>
          )}
          {(o.clientName || o.clientPhone) && (
            <div className="order-details-row"><Phone size={12} /> <span>{o.clientName || '—'} · {o.clientPhone || '—'}</span></div>
          )}
          {o.comment && (
            <div className="order-details-row pre"><MessageSquare size={12} /> <span className="wrap pre">{o.comment}</span></div>
          )}
          {o.deal === 'fixed' && (
            <div className="order-details-row deal">
              <Wallet size={12} />
              <span>Сдельная сделка: фикс за уборку, время не оплачивается</span>
            </div>
          )}
          <div className="order-details-row total">
            <span>{o.deal === 'fixed' ? 'Фикс за уборку' : 'К оплате'}</span>
            <b>{o.currency}{effPrice.toLocaleString('ru-RU')}</b>
          </div>
        </div>
      )}
    </div>
  );
}


export default function SellerApp({ onExit }: { onExit: () => void }) {
  const [cfg, setCfg] = useState<SellerConfig>(DEFAULT_SELLER);
  const [copied, setCopied] = useState(false);
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());

  useEffect(() => {
    const sync = () => setOrders(loadOrders());
    sync();
    return subscribeOrders(sync);
  }, []);

  // Продавец держит вкладку открытой — обновляем заказы и на других устройствах.
  useEffect(() => {
    const t = window.setInterval(() => {
      if (document.visibilityState === 'visible') void syncOrders();
    }, 5000);
    return () => window.clearInterval(t);
  }, []);

  const pending = orders.filter((o) => o.status === 'requested');
  const offered = orders.filter((o) => o.status === 'offers');
  const awaiting = orders.filter((o) => o.status === 'confirmed' || o.status === 'awaiting-proof');
  const paid = orders.filter((o) => o.status === 'paid');
  const history = orders.filter((o) => o.status === 'declined' || o.status === 'cancelled');

  // Заказ, который продавец сейчас правит под себя.
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState({ minutes: 0, price: 0, date: '', slot: '', note: '' });

  function startEdit(o: Order) {
    setEditing(o.id);
    setDraft({
      minutes: o.minutes,
      price: o.offer?.price ?? (o.deal === 'fixed' ? o.fixedPrice ?? o.price : o.price),
      date: o.offer?.date ?? o.date,
      slot: o.offer?.slot ?? o.slot,
      note: o.offer?.note ?? '',
    });
  }

  function saveOffer() {
    if (!editing) return;
    const o = orders.find((x) => x.id === editing);
    // Для сдельной сделки время не оплачивается — его не меняем.
    const isFixed = o?.deal === 'fixed';
    void updateOrder(editing, {
      status: 'offers',
      offer: {
        minutes: isFixed && o ? o.minutes : Math.max(1, Math.round(draft.minutes)),
        price: Math.max(0, Math.round(draft.price)),
        date: draft.date,
        slot: draft.slot,
        note: draft.note.trim() || undefined,
      },
    });
    setEditing(null);
  }

  function decline(id: string) {
    void updateOrder(id, { status: 'declined' });
    setEditing(null);
  }

  const link = useMemo(() => buildBuyerLink(cfg), [cfg]);
  const valid = cfg.brand.trim().length > 0 && cfg.rate > 0 && cfg.payments.length > 0;

  function patch(p: Partial<SellerConfig>) {
    setCfg((prev) => ({ ...prev, ...p }));
  }

  function togglePayment(id: PaymentMethodId) {
    setCfg((prev) => ({
      ...prev,
      payments: prev.payments.includes(id)
        ? prev.payments.filter((x) => x !== id)
        : [...prev.payments, id],
    }));
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = link;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="app seller-app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark"><Store size={18} /></span>
          <div>
            <b>CleanFlow</b>
            <small>кабинет продавца</small>
          </div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={onExit} data-testid="seller-exit">
          <ChevronLeft size={16} /> Витрина
        </button>
      </header>

      <main className="main">
        <section className="screen seller-grid">
          <div className="seller-form">
            <div className="hero">
              <h1>Ваши расценки</h1>
              <p>Заполните один раз — и отправляйте покупателям ссылку с вашей ценой.</p>
            </div>

            <div className="card orders-card" data-testid="seller-orders">
              <div className="card-head">
                <h3><Inbox size={15} /> Заказы</h3>
                <span className="hint">
                  {pending.length > 0
                    ? `${pending.length} ждёт решения`
                    : awaiting.length > 0
                      ? `${awaiting.length} ждёт оплаты`
                      : 'пока пусто'}
                </span>
              </div>

              {orders.length === 0 && (
                <div className="orders-empty">
                  <Inbox size={20} />
                  <b>Заказов пока нет</b>
                  <span>Когда покупатель отправит заявку, она появится здесь.</span>
                </div>
              )}

              {/* ——— Новая заявка ——— */}
              {pending.length > 0 && (
                <div className="orders-list">
                  {pending.map((o) => (
                    <div className="order" key={o.id} data-testid={`order-${o.id}`}>
                      <div className="order-top">
                        <b>{o.clientName || 'Покупатель'}</b>
                        <span className="order-id">{o.id}</span>
                      </div>
                      <ul className="order-meta">
                        {o.address && <li><MapPin size={13} /> {o.address}</li>}
                        {o.date && <li><CalendarDays size={13} /> {fmtDate(o.date)}</li>}
                        {o.slot && <li><Clock size={13} /> {o.slot}</li>}
                        {o.clientPhone && <li><Phone size={13} /> {o.clientPhone}</li>}
                      </ul>
                      {o.comment && <p className="order-note">{o.comment}</p>}
                      <OrderDetails o={o} effMinutes={o.minutes} effPrice={o.price} />
                      <div className="order-sum">
                        <span>{o.minutes} мин · {o.summary.length} разд.</span>
                        <b>{o.currency}{o.price.toLocaleString('ru-RU')}</b>
                      </div>
                      <div className="order-actions">
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => startEdit(o)}
                          data-testid={`order-edit-${o.id}`}
                        >
                          <Sparkles size={14} /> Изменить и предложить
                        </button>
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => decline(o.id)}
                          data-testid={`order-decline-${o.id}`}
                        >
                          <X size={14} /> Отказ
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* ——— Предложено ——— */}
              {offered.length > 0 && (
                <>
                  <span className="label ff-label">Предложено</span>
                  <div className="orders-list">
                    {offered.map((o) => (
                      <div className="order compact" key={o.id} data-testid={`offered-${o.id}`}>
                        <div className="order-top">
                          <b>{o.id} · {fmtDate(o.date)} {o.slot}</b>
                          <span className={`order-status offers`}>{STATUS_TEXT.offers}</span>
                        </div>
                        <span className="order-addr">{o.address}</span>
                        <OrderDetails
                          o={o}
                          effMinutes={o.offer?.minutes ?? o.minutes}
                          effPrice={o.offer?.price ?? o.price}
                        />
                        <div className="order-sum">
                          <span>
                            {o.deal === 'fixed'
                              ? <>фикс {o.currency}{o.offer?.price ?? o.price}</>
                              : <>{o.offer?.minutes} мин · {o.currency}{o.offer?.price ?? o.price}</>}
                          </span>
                          <span className="order-phone">{o.clientPhone}</span>
                        </div>
                        <div className="order-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => startEdit(o)}
                            data-testid={`order-edit-offered-${o.id}`}
                          >
                            <Sparkles size={14} /> Редактировать
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => decline(o.id)}
                          >
                            <X size={14} /> Отказ
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* ——— Требуется ваше действие ——— */}
              {awaiting.length > 0 && (
                <>
                  <span className="label ff-label" style={{ color: '#a16207' }}>
                    ⚡ Требуется ваше действие
                  </span>
                  <div className="orders-list">
                    {awaiting.map((o) => {
                      const needsProof = o.status === 'confirmed';
                      const hasProof = o.proof?.sentAt != null;
                      return (
                        <div className="order compact awaiting" key={o.id} data-testid={`awaiting-${o.id}`}>
                          <div className="order-top">
                            <b>{o.id} · {fmtDate(o.date)} {o.slot}</b>
                            <span className={`order-status ${o.status}`}>
                              {o.status === 'confirmed' ? 'Ждём перевод' : 'Проверка перевода'}
                            </span>
                          </div>
                          <span className="order-addr">{o.address}</span>
                          <OrderDetails
                            o={o}
                            effMinutes={o.offer?.minutes ?? o.minutes}
                            effPrice={o.offer?.price ?? o.price}
                          />
                          <div className="order-sum">
                            <span>{o.currency}{o.price.toLocaleString('ru-RU')}</span>
                            <span className="order-phone">{o.clientPhone}</span>
                          </div>
                          {o.method && (
                            <div className="awaiting-method">
                              Оплата: {PAYMENTS.find((p) => p.id === o.method)?.name ?? o.method}
                              {o.method === 'cash' ? ' (при встрече)' : ''}
                            </div>
                          )}

                          {/* Нет перевода — показываем куда переводить */}
                          {needsProof && !hasProof && (
                            <div className="awaiting-notice" data-testid="awaiting-transfer-info">
                              <AlertCircle size={14} />
                              <span>
                                {o.method === 'cash'
                                  ? 'Покупатель выбрал наличные при встрече. После уборки ждём перевод на ' + (o.payPhone || '—') + ' — пришлите нам скриншот.'
                                  : 'Переводите на ' + (o.payPhone || '—') + ' (банк ' + (o.payBank || '—') + '). Ждём скриншот от покупателя.'}
                              </span>
                            </div>
                          )}

                          {/* Прут прилетел — продавец проверяет */}
                          {hasProof && o.proof?.sentAt != null && !o.proof?.verdict && (
                            <div className="awaiting-proof" data-testid="awaiting-proof">
                              {o.proof.image && (
                                <img
                                  src={o.proof.image}
                                  alt="Скриншот перевода"
                                  className="proof-image"
                                  data-testid="proof-image"
                                />
                              )}
                              {o.proof.note && <p className="proof-note">{o.proof.note}</p>}
                              <div className="proof-actions">
                                <button
                                  className="btn btn-primary btn-sm"
                                  onClick={() =>
                                    void updateOrder(o.id, {
                                      status: 'paid',
                                      proof: {
                                        ...o.proof,
                                        sentAt: o.proof!.sentAt,
                                        verdict: 'ok',
                                        verdictNote: undefined,
                                      },
                                    })
                                  }
                                  data-testid={`proof-ok-${o.id}`}
                                >
                                  <Check size={14} /> Подтвердить
                                </button>
                                <button
                                  className="btn btn-ghost btn-sm"
                                  onClick={() => {
                                    const note = prompt('Почему не прошло? Напишите причину:');
                                    void updateOrder(o.id, {
                                      proof: {
                                        ...o.proof,
                                        sentAt: o.proof!.sentAt,
                                        verdict: 'retry',
                                        verdictNote: note || undefined,
                                      },
                                    });
                                  }}
                                  data-testid={`proof-retry-${o.id}`}
                                >
                                  <X size={14} /> Запросить снова
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Продавец проверил — не прошёл */}
                          {hasProof && o.proof?.verdict === 'retry' && (
                            <div className="awaiting-retry" data-testid="awaiting-retry">
                              <AlertCircle size={14} />
                              <span>
                                <b>Перевод не прошёл:</b> {o.proof.verdictNote || 'Не указано'}
                                <br />
                                <small>Ожидается новый скриншот от покупателя.</small>
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {/* ——— Оплачено ——— */}
              {paid.length > 0 && (
                <>
                  <span className="label ff-label">Оплачено</span>
                  <div className="orders-list">
                    {paid.map((o) => (
                      <div className="order compact" key={o.id} data-testid={`paid-${o.id}`}>
                        <div className="order-top">
                          <b>{o.id} · {fmtDate(o.date)} {o.slot}</b>
                          <span className="order-status paid"><BadgeCheck size={12} /> {STATUS_TEXT.paid}</span>
                        </div>
                        <span className="order-addr">{o.address}</span>
                        <div className="order-sum">
                          <span>{o.method ? (PAYMENTS.find((p) => p.id === o.method)?.name ?? '—') : '—'}</span>
                          <b>{o.currency}{o.price.toLocaleString('ru-RU')}</b>
                        </div>
                        {o.proof?.verdict === 'ok' && (
                          <div className="proof-ok-badge" data-testid="proof-ok-badge">
                            <Check size={12} /> Пруф подтверждён
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* ——— Отклонено ——— */}
              {history.length > 0 && (
                <>
                  <span className="label ff-label">Отклонено</span>
                  <div className="orders-list muted">
                    {history.map((o) => (
                      <div className="order compact" key={o.id}>
                        <div className="order-top">
                          <b>{o.id}</b>
                          <span className="order-status declined">{STATUS_TEXT.declined}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* ——— Форма редактирования ——— */}
              {editing && (() => {
                const edOrder = orders.find((x) => x.id === editing);
                const isFixed = edOrder?.deal === 'fixed';
                return (
                <div className="order-editor" data-testid="order-editor">
                  <h4>Предложить покупателю</h4>
                  {isFixed && (
                    <p className="field-hint">
                      Сдельная сделка: время не оплачивается — предложите свою цену за уборку.
                    </p>
                  )}
                  <div className="ff-row">
                    {!isFixed && (
                      <label className="ff">
                        <span>Время, мин</span>
                        <input
                          type="number"
                          min={10}
                          value={draft.minutes}
                          onChange={(e) => setDraft((d) => ({ ...d, minutes: Number(e.target.value) || 0 }))}
                          data-testid="editor-minutes"
                        />
                      </label>
                    )}
                    <label className="ff">
                      <span>{isFixed ? `Цена за уборку, ${cfg.currency}` : `Цена, ${cfg.currency}`}</span>
                      <input
                        type="number"
                        min={0}
                        step={50}
                        value={draft.price}
                        onChange={(e) => setDraft((d) => ({ ...d, price: Number(e.target.value) || 0 }))}
                        data-testid="editor-price"
                      />
                    </label>
                  </div>
                  <div className="ff-row">
                    <label className="ff">
                      <span>Дата</span>
                      <input
                        type="date"
                        value={draft.date}
                        onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))}
                        data-testid="editor-date"
                      />
                    </label>
                    <label className="ff">
                      <span>Слот</span>
                      <select
                        value={draft.slot}
                        onChange={(e) => setDraft((d) => ({ ...d, slot: e.target.value }))}
                        data-testid="editor-slot"
                      >
                        {['09:00–12:00', '12:00–15:00', '15:00–18:00', '18:00–21:00'].map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <label className="ff">
                    <span>Примечание</span>
                    <input
                      value={draft.note}
                      onChange={(e) => setDraft((d) => ({ ...d, note: e.target.value }))}
                      placeholder="Комментарий к предложению"
                      data-testid="editor-note"
                    />
                  </label>
                  <div className="order-actions">
                    <button
                      className="btn btn-primary"
                      onClick={saveOffer}
                      data-testid="editor-save"
                    >
                      <Check size={16} /> Отправить предложение
                    </button>
                    <button
                      className="btn btn-ghost"
                      onClick={() => setEditing(null)}
                      data-testid="editor-cancel"
                    >
                      Отмена
                    </button>
                  </div>
                </div>
                );
              })()}
            </div>

            <div className="card">
              <div className="card-head"><h3>О компании</h3></div>
              <label className="ff">
                <span>Название</span>
                <input
                  value={cfg.brand}
                  maxLength={60}
                  onChange={(e) => patch({ brand: e.target.value })}
                  placeholder="Например, Клининг «Сияние»"
                  data-testid="seller-brand"
                />
              </label>
              <label className="ff">
                <span>Контакт для связи</span>
                <input
                  value={cfg.contact}
                  onChange={(e) => patch({ contact: e.target.value })}
                  placeholder="Телефон, Telegram или WhatsApp"
                  data-testid="seller-contact"
                />
              </label>
              <label className="ff">
                <span>Условие оплаты</span>
                <input
                  value={cfg.note ?? ''}
                  maxLength={280}
                  onChange={(e) => patch({ note: e.target.value })}
                  placeholder="Например, предоплата 50%"
                />
                <span className="char-count">{(cfg.note ?? '').length}/280</span>
              </label>

              <span className="label ff-label">Куда переводить деньги</span>
              <div className="ff-row">
                <label className="ff">
                  <span>Телефон для перевода</span>
                  <input
                    value={cfg.payPhone ?? ''}
                    onChange={(e) => patch({ payPhone: e.target.value })}
                    placeholder="+7 900 000-00-00"
                    data-testid="seller-pay-phone"
                  />
                </label>
                <label className="ff">
                  <span>Банк получателя</span>
                  <input
                    value={cfg.payBank ?? ''}
                    onChange={(e) => patch({ payBank: e.target.value })}
                    placeholder="Сбербанк, Т-Банк, Альфа…"
                    data-testid="seller-pay-bank"
                  />
                </label>
              </div>
              <p className="field-hint">
                Покупатель увидит номер и банк на экране оплаты и пришлёт скриншот
                перевода — вы проверите его в заказе.
              </p>
            </div>

            <div className="card">
              <div className="card-head">
                <h3><Clock size={15} /> Тариф</h3>
                <span className="hint">по нему покупатель увидит цену</span>
              </div>
              <div className="ff-row">
                <label className="ff">
                  <span>Ставка за час</span>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={cfg.rate}
                    onChange={(e) => patch({ rate: Math.max(0, Number(e.target.value) || 0) })}
                    data-testid="seller-rate"
                  />
                </label>
                <label className="ff">
                  <span>Валюта</span>
                  <select
                    value={cfg.currency}
                    onChange={(e) => patch({ currency: e.target.value })}
                    data-testid="seller-currency"
                  >
                    {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
              </div>

              <span className="label ff-label">Коэффициент по загрязнению</span>
              <div className="dirt-grid">
                {(['light', 'medium', 'heavy'] as const).map((k) => (
                  <label className="ff dirt-cell" key={k}>
                    <span>{{ light: 'Лёгкое', medium: 'Среднее', heavy: 'Сильное' }[k]}</span>
                    <input
                      type="number"
                      min={0.5}
                      max={3}
                      step={0.05}
                      value={cfg.dirt[k]}
                      onChange={(e) =>
                        patch({
                          dirt: {
                            ...cfg.dirt,
                            [k]: Math.min(3, Math.max(0.5, Number(e.target.value) || 1)),
                          },
                        })
                      }
                      data-testid={`seller-dirt-${k}`}
                    />
                  </label>
                ))}
              </div>
              <p className="field-hint">
                1.25 значит «средняя уборка дороже лёгкой на 25%».
              </p>

              <span className="label ff-label">Сдельная работа (фикс за уборку)</span>
              <div className="segmented deal-seg">
                {DEAL_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={(cfg.dealMode ?? 'both') === m.id ? 'on' : ''}
                    onClick={() => patch({ dealMode: m.id })}
                    data-testid={`seller-deal-${m.id}`}
                  >
                    <b>{m.name}</b>
                    <small>{m.note}</small>
                  </button>
                ))}
              </div>
              {(cfg.dealMode ?? 'both') !== 'time' && (
                <div className="ff-row">
                  <label className="ff">
                    <span>Фикс, регулярная уборка ({cfg.currency})</span>
                    <input
                      type="number"
                      min={0}
                      step={100}
                      value={cfg.fixedRegular ?? 0}
                      onChange={(e) => patch({ fixedRegular: Math.max(0, Number(e.target.value) || 0) })}
                      data-testid="seller-fixed-regular"
                    />
                  </label>
                  <label className="ff">
                    <span>Фикс, генеральная ({cfg.currency})</span>
                    <input
                      type="number"
                      min={0}
                      step={100}
                      value={cfg.fixedGeneral ?? 0}
                      onChange={(e) => patch({ fixedGeneral: Math.max(0, Number(e.target.value) || 0) })}
                      data-testid="seller-fixed-general"
                    />
                  </label>
                </div>
              )}
              <p className="field-hint">
                Сдельная сделка: покупатель платит фикс за уборку, а не за часы. При «Оба
                варианта» покупатель сам выбирает — по времени или фикс.
              </p>
            </div>

            <div className="card" data-testid="seller-speed">
              <div className="card-head">
                <h3><Clock size={15} /> Время работы</h3>
                <span className="hint">ваши нормативы</span>
              </div>
              <p className="field-hint">
                Сколько квадратов вы успеваете за час. По этим числам покупатель видит
                примерное время, а вы уже уточняете его в заказе.
              </p>
              <div className="ff-row">
                <label className="ff">
                  <span>Полы, м²/час</span>
                  <input
                    type="number"
                    min={5}
                    max={300}
                    step={5}
                    value={(cfg.speed ?? DEFAULT_SPEED).floor}
                    onChange={(e) =>
                      patch({
                        speed: {
                          floor: Math.max(5, Math.min(300, Number(e.target.value) || 5)),
                          surface: (cfg.speed ?? DEFAULT_SPEED).surface,
                        },
                      })
                    }
                    data-testid="seller-speed-floor"
                  />
                </label>
                <label className="ff">
                  <span>Поверхности, м²/час</span>
                  <input
                    type="number"
                    min={5}
                    max={300}
                    step={5}
                    value={(cfg.speed ?? DEFAULT_SPEED).surface}
                    onChange={(e) =>
                      patch({
                        speed: {
                          floor: (cfg.speed ?? DEFAULT_SPEED).floor,
                          surface: Math.max(5, Math.min(300, Number(e.target.value) || 5)),
                        },
                      })
                    }
                    data-testid="seller-speed-surface"
                  />
                </label>
              </div>
            </div>

            <div className="card">
              <div className="card-head">
                <h3>Способы оплаты</h3>
                <span className="hint">выберет покупатель</span>
              </div>
              <span className="label ff-label"><Wallet size={13} /> Когда вам удобнее получить деньги</span>
              <div className="pay-grid timing-grid">
                {PAY_TIMINGS.map((t) => {
                  const on = (cfg.payTiming ?? 'any') === t.id;
                  return (
                    <button
                      key={t.id}
                      className={`pay-check ${on ? 'on' : ''}`}
                      onClick={() => patch({ payTiming: t.id })}
                      aria-pressed={on}
                      data-testid={`seller-timing-${t.id}`}
                    >
                      <span className="pay-text">
                        <b>{t.name}</b>
                        <small>{t.note}</small>
                      </span>
                      <span className="pay-radio">{on && <Check size={12} strokeWidth={3} />}</span>
                    </button>
                  );
                })}
              </div>
              <div className="pay-grid">
                {PAYMENTS.map((p) => {
                  const on = cfg.payments.includes(p.id);
                  const Icon = PAY_ICONS[p.id];
                  return (
                    <button
                      key={p.id}
                      className={`pay-check ${on ? 'on' : ''}`}
                      onClick={() => togglePayment(p.id)}
                      aria-pressed={on}
                      data-testid={`seller-pay-${p.id}`}
                    >
                      <span className="pay-ico"><Icon size={18} strokeWidth={1.8} /></span>
                      <span className="pay-text">
                        <b>{p.name}</b>
                        <small>{p.note}</small>
                      </span>
                      <span className="pay-radio">{on && <Check size={12} strokeWidth={3} />}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="seller-link">
            <div className="link-card">
              <div className="link-head">
                <Sparkles size={16} />
                <b>Ссылка для покупателя</b>
              </div>

              {!valid ? (
                <p className="link-warn">
                  <Info size={14} />
                  Заполните название, ставку и хотя бы один способ оплаты.
                </p>
              ) : (
                <>
                  <p className="link-hint">
                    Отправьте её покупателю — он откроет витрину с вашей ценой{' '}
                    <b>{cfg.currency}{cfg.rate}/час</b> и оплатит удобным способом.
                  </p>
                  <textarea className="link-box" readOnly value={link} data-testid="seller-link" rows={4} />
                  <div className="link-actions">
                    <button className="btn btn-primary" onClick={copy} data-testid="seller-copy">
                      {copied ? <><Check size={16} /> Скопировано</> : <><Copy size={16} /> Копировать</>}
                    </button>
                    <button
                      className="btn btn-ghost"
                      onClick={() => window.open(link, '_blank', 'noopener')}
                      data-testid="seller-open"
                    >
                      <ExternalLink size={16} /> Открыть как покупатель
                    </button>
                  </div>

                  <div className="link-summary">
                    <b>{cfg.brand}</b>
                    <span>{cfg.contact}</span>
                    {cfg.note && <span className="link-note">{cfg.note}</span>}
                    <div className="link-pays">
                      {cfg.payments.map((id) => {
                        const Icon = PAY_ICONS[id];
                        return (
                          <span key={id} className="link-pay"><Icon size={13} /> {PAYMENTS.find((p) => p.id === id)?.name}</span>
                        );
                      })}
                    </div>
                  </div>

                  <p className="link-demo">
                    <Info size={12} /> Цена зашита в ссылку. Для настоящей оплаты и заказов нужен сервер.
                  </p>
                </>
              )}
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
