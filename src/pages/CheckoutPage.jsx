import React, { useState } from 'react';
import {
  Check,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { formatIDR } from '../data/i18n';

export default function CheckoutPage({
  initialStep = 1,
  bag,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  onRecordCustomerOrder,
  navigate,
  t,
}) {
  const [step, setStep] = useState(initialStep);
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderRef, setOrderRef] = useState(null);

  const [delivery, setDelivery] = useState({
    firstName: 'Elena',
    lastName: 'Laurent',
    email: 'elena.laurent@vaelux.com',
    address: '24 Rue du Faubourg Saint-Honoré',
    city: 'Paris',
    postalCode: '75008',
  });

  const [payment, setPayment] = useState({
    cardNumber: '4242  ••••  ••••  4242',
    expiry: '09/28',
    cvc: '842',
    nameOnCard: 'ELENA LAURENT',
  });

  const subtotal = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCost =
    shippingMethod === 'express' ? 45000 : subtotal >= 500000 || subtotal === 0 ? 0 : 25000;
  const taxEstimate = Math.round(subtotal * 0.11);
  const total = subtotal + deliveryCost;

  const handleCompleteOrder = (e) => {
    e.preventDefault();
    const ref = `VLX-${Math.floor(100000 + Math.random() * 900000)}`;
    if (onRecordCustomerOrder) {
      onRecordCustomerOrder({
        orderRef: ref,
        customerName: `${delivery.firstName} ${delivery.lastName}`.trim(),
        email: delivery.email,
        items: bag.map((item) => ({
          name: item.name,
          size: item.sizeShort || item.sizeLabel,
          qty: item.quantity,
          price: item.price,
        })),
        total,
      });
    }
    setOrderRef(ref);
    setStep(4);
    onClearBag();
  };

  const steps = [
    { num: 1, label: 'BAG' },
    { num: 2, label: 'DELIVERY' },
    { num: 3, label: 'PAYMENT' },
  ];

  return (
    <div className="min-h-screen bg-[#0A0807] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* 3-Step Visual Progress Stepper */}
        {step <= 3 && (
          <div className="mx-auto max-w-xl mb-14">
            <div className="flex items-center justify-between">
              {steps.map((s, idx) => {
                const isDone = step > s.num;
                const isCurrent = step === s.num;
                return (
                  <React.Fragment key={s.num}>
                    <button
                      type="button"
                      disabled={s.num > step}
                      onClick={() => s.num < step && setStep(s.num)}
                      className={`flex flex-col items-center gap-2 ${
                        s.num < step ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium transition-all ${
                          isDone
                            ? 'bg-[#F4DFBB] text-[#0A0807]'
                            : isCurrent
                            ? 'bg-[#8C3B14] text-[#F4DFBB] ring-2 ring-[#F4843A]/60'
                            : 'border border-[#F4DFBB]/20 text-[#98897B]'
                        }`}
                      >
                        {isDone ? <Check className="w-4 h-4" strokeWidth={2.5} /> : s.num}
                      </span>
                      <span
                        className={`text-[10px] tracking-[0.24em] ${
                          isCurrent || isDone ? 'text-[#F4DFBB]' : 'text-[#98897B]'
                        }`}
                      >
                        {s.label}
                      </span>
                    </button>

                    {idx < steps.length - 1 && (
                      <div
                        className={`h-px flex-1 mx-4 -mt-5 transition-colors ${
                          step > s.num ? 'bg-[#F4DFBB]/60' : 'bg-[#F4DFBB]/15'
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}

        {/* Order Confirmation Screen */}
        {step === 4 ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-[#F4DFBB]/15 bg-gradient-to-b from-[#1A0D0A] to-[#0D0A09] p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full btn-fire mb-6">
              <Check className="w-7 h-7 text-[#160904]" strokeWidth={2.4} />
            </div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#F4843A]">
              Order Confirmed · {orderRef}
            </p>
            <h1 className="mt-3 font-serif text-5xl text-[#F4DFBB]">
              Thank <span className="serif-italic">you.</span>
            </h1>
            <p className="mt-4 text-sm text-[#98897B] leading-relaxed">
              Your Vaelux flacons are now being prepared at our Grasse atelier. Any custom
              engravings are hand-cut onto the black glass and inspected before dispatch.
            </p>
            <p className="mt-3 text-xs text-[#F4DFBB]/80">
              A confirmation dossier has been sent to{' '}
              <span className="text-[#F4843A]">{delivery.email}</span>.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate({ page: 'products' })}
                className="btn-fire inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs cursor-pointer"
              >
                <span>Continue exploring</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'home' })}
                className="btn-ghost rounded-full px-7 py-3 text-xs cursor-pointer"
              >
                Return home
              </button>
            </div>
          </div>
        ) : bag.length === 0 ? (
          /* Empty Bag State */
          <div className="mx-auto max-w-lg rounded-2xl border border-[#F4DFBB]/12 bg-[#0E0A09] py-20 px-8 text-center">
            <h1 className="font-serif text-5xl text-[#F4DFBB]">
              Your <span className="serif-italic">Bag</span> is empty
            </h1>
            <p className="mt-3 text-sm text-[#98897B]">
              Explore our six black-glass accords or personalize a bottle in the Engraving
              Atelier.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'products' })}
              className="btn-fire mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs cursor-pointer"
            >
              <span>Discover the collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          /* Active 2-Column Checkout Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Step Content */}
            <div className="lg:col-span-7">
              {step === 1 && (
                <div>
                  <h1 className="font-serif text-5xl text-[#F4DFBB] mb-8">
                    Your <span className="serif-italic">Bag</span>
                  </h1>

                  <div className="divide-y divide-[#F4DFBB]/12 border-y border-[#F4DFBB]/12">
                    {bag.map((item) => (
                      <div
                        key={item.key}
                        className="flex gap-5 py-6 items-start"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            navigate({ page: 'product', id: item.productId })
                          }
                          className="h-24 w-20 shrink-0 overflow-hidden rounded-sm border border-[#F4DFBB]/12 bg-[#0D0A09] cursor-pointer"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-serif text-2xl text-[#F4DFBB]">
                                {item.name}
                              </h3>
                              <p className="text-xs text-[#98897B] mt-0.5">
                                {item.sizeLabel}
                              </p>
                            </div>
                            <span className="text-base font-medium text-[#F4DFBB] whitespace-nowrap">
                              {formatIDR(item.price * item.quantity)}
                            </span>
                          </div>

                          {item.engraving && (
                            <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#F4843A]/35 bg-[#F4843A]/10 px-3 py-1 text-[11px] text-[#F4DFBB]">
                              <Sparkles className="w-3 h-3 text-[#F4843A]" />
                              <span>
                                Engraved: “{item.engraving.line1}
                                {item.engraving.line2 ? ` · ${item.engraving.line2}` : ''}”
                              </span>
                            </div>
                          )}

                          <div className="mt-4 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#F4DFBB]/18 bg-[#120D0B] px-1.5 py-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full text-[#F4DFBB] hover:bg-[#F4DFBB]/10 cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs text-[#F4DFBB]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full text-[#F4DFBB] hover:bg-[#F4DFBB]/10 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              className="inline-flex items-center gap-1.5 text-xs text-[#98897B] hover:text-[#F4843A] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'products' })}
                      className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Continue shopping</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="btn-fire inline-flex items-center gap-2 rounded-full px-8 py-3 text-xs sm:text-sm cursor-pointer"
                    >
                      <span>Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep(3);
                  }}
                >
                  <h1 className="font-serif text-5xl text-[#F4DFBB] mb-8">
                    Delivery <span className="serif-italic">Details</span>
                  </h1>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        value={delivery.firstName}
                        onChange={(e) =>
                          setDelivery({ ...delivery, firstName: e.target.value })
                        }
                        className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        value={delivery.lastName}
                        onChange={(e) =>
                          setDelivery({ ...delivery, lastName: e.target.value })
                        }
                        className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={delivery.email}
                        onChange={(e) =>
                          setDelivery({ ...delivery, email: e.target.value })
                        }
                        className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                        Street Address
                      </label>
                      <input
                        type="text"
                        required
                        value={delivery.address}
                        onChange={(e) =>
                          setDelivery({ ...delivery, address: e.target.value })
                        }
                        className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={delivery.city}
                        onChange={(e) =>
                          setDelivery({ ...delivery, city: e.target.value })
                        }
                        className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        required
                        value={delivery.postalCode}
                        onChange={(e) =>
                          setDelivery({ ...delivery, postalCode: e.target.value })
                        }
                        className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Shipping Method Selection */}
                  <div className="mt-8 space-y-3">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#98897B]">
                      Shipping Method
                    </p>
                    {[
                      {
                        id: 'standard',
                        title: 'Standard Delivery (3–5 days)',
                        price: subtotal >= 500000 ? 'Gratis' : formatIDR(25000),
                      },
                      {
                        id: 'express',
                        title: 'Express Courier (1–2 days)',
                        price: formatIDR(45000),
                      },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setShippingMethod(opt.id)}
                        className={`flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left text-sm transition-all cursor-pointer ${
                          shippingMethod === opt.id
                            ? 'border-[#F4843A] bg-[#F4843A]/8 text-[#F4DFBB]'
                            : 'border-[#F4DFBB]/15 bg-[#120D0B] text-[#98897B] hover:border-[#F4DFBB]/35'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`h-3.5 w-3.5 rounded-full border flex items-center justify-center ${
                              shippingMethod === opt.id
                                ? 'border-[#F4843A]'
                                : 'border-[#98897B]'
                            }`}
                          >
                            {shippingMethod === opt.id && (
                              <span className="h-2 w-2 rounded-full bg-[#F4843A]" />
                            )}
                          </span>
                          <span>{opt.title}</span>
                        </span>
                        <span className="font-medium text-[#F4DFBB]">{opt.price}</span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className="btn-fire inline-flex items-center gap-2 rounded-full px-8 py-3 text-xs sm:text-sm cursor-pointer"
                    >
                      <span>Continue to payment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {step === 3 && (
                <form onSubmit={handleCompleteOrder}>
                  <h1 className="font-serif text-5xl text-[#F4DFBB] mb-8">
                    Payment <span className="serif-italic">Method</span>
                  </h1>

                  {/* Payment Method Pills */}
                  <div className="flex flex-wrap gap-3 mb-7">
                    {[
                      { id: 'card', label: 'Credit / Debit Card' },
                      { id: 'apple', label: 'Apple Pay' },
                      { id: 'klarna', label: 'Klarna' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`rounded-full px-5 py-2.5 text-xs transition-all cursor-pointer ${
                          paymentMethod === m.id
                            ? 'bg-[#F4DFBB] text-[#0A0807] font-medium'
                            : 'border border-[#F4DFBB]/20 text-[#98897B] hover:text-[#F4DFBB]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                          Card Number
                        </label>
                        <input
                          type="text"
                          required
                          value={payment.cardNumber}
                          onChange={(e) =>
                            setPayment({ ...payment, cardNumber: e.target.value })
                          }
                          className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            required
                            value={payment.expiry}
                            onChange={(e) =>
                              setPayment({ ...payment, expiry: e.target.value })
                            }
                            className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                            CVC
                          </label>
                          <input
                            type="text"
                            required
                            value={payment.cvc}
                            onChange={(e) =>
                              setPayment({ ...payment, cvc: e.target.value })
                            }
                            className="w-full rounded-full border border-[#F4843A]/60 bg-[#120D0B] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                          Name on Card
                        </label>
                        <input
                          type="text"
                          required
                          value={payment.nameOnCard}
                          onChange={(e) =>
                            setPayment({ ...payment, nameOnCard: e.target.value })
                          }
                          className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-[#F4DFBB]/15 bg-[#120D0B] p-6 text-sm text-[#98897B]">
                      You will complete your encrypted{' '}
                      <span className="text-[#F4DFBB]">
                        {paymentMethod === 'apple' ? 'Apple Pay' : 'Klarna'}
                      </span>{' '}
                      authorisation immediately upon clicking Pay now.
                    </div>
                  )}

                  <div className="mt-5 flex items-center gap-2 text-xs text-[#98897B]">
                    <ShieldCheck className="w-4 h-4 text-[#F4843A]" />
                    <span>256-bit encrypted atelier checkout</span>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className="btn-fire inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs sm:text-sm cursor-pointer"
                    >
                      <span>{t?.checkout?.payNow || 'Pay now'} {formatIDR(total)}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Sticky Order Summary (Warm Deep Oxblood-Brown Panel) */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 rounded-xl border border-[#F4DFBB]/12 bg-gradient-to-b from-[#23120D] to-[#140B08] p-6 sm:p-7">
              <div className="flex items-baseline justify-between pb-4 border-b border-[#F4DFBB]/12">
                <h2 className="font-serif text-2xl text-[#F4DFBB]">
                  Order Summary
                </h2>
                <span className="text-xs text-[#98897B]">
                  ({bag.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
              </div>

              <div className="divide-y divide-[#F4DFBB]/10 max-h-64 overflow-y-auto my-4">
                {bag.map((item) => (
                  <div key={item.key} className="flex items-center gap-3.5 py-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-12 rounded-sm object-cover bg-[#0A0807]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-lg text-[#F4DFBB] leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#98897B] truncate">
                        {item.sizeLabel} × {item.quantity}
                        {item.engraving ? ` · “${item.engraving.line1}”` : ''}
                      </p>
                    </div>
                    <span className="text-xs text-[#F4DFBB] whitespace-nowrap">
                      {formatIDR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#F4DFBB]/12 pt-4 space-y-2.5 text-xs">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-2">
                  Pricing
                </p>
                <div className="flex justify-between text-[#98897B]">
                  <span>{t?.checkout?.subtotal || 'Subtotal'}</span>
                  <span className="text-[#F4DFBB]">{formatIDR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#98897B]">
                  <span>{t?.checkout?.engraving || 'Engraving'}</span>
                  <span className="text-[#F4843A]">{t?.checkout?.complimentary || 'Complimentary'}</span>
                </div>
                <div className="flex justify-between text-[#98897B]">
                  <span>{t?.checkout?.delivery || 'Delivery'}</span>
                  <span className="text-[#F4DFBB]">
                    {deliveryCost === 0 ? t?.checkout?.free || 'Free' : formatIDR(deliveryCost)}
                  </span>
                </div>
                <div className="flex justify-between text-[#98897B]">
                  <span>{t?.checkout?.tax || 'Included VAT (11%)'}</span>
                  <span className="text-[#F4DFBB]/80">{formatIDR(taxEstimate)}</span>
                </div>

                <div className="flex justify-between items-baseline border-t border-[#F4DFBB]/15 pt-4 mt-4 text-sm">
                  <span className="text-[#F4DFBB] font-medium">
                    {t?.checkout?.estimatedTotal || 'Estimated Total'}
                  </span>
                  <span className="font-serif text-3xl text-[#F4DFBB]">
                    {formatIDR(total)}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
