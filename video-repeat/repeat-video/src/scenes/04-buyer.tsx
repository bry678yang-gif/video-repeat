import {Circle, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, delay, easeOutBack, easeOutCubic, fadeTransition, useTime, waitFor} from '@motion-canvas/core';
import {t} from '../copy';
import {C, CaptionView, Finger, Phone, holdUntil, makeCaption, setCaption, swap, tap} from '../lib';
import {BCheckout, BDetail, BHome, BOrder, BRole, CheckoutRefs, DetailRefs, OrderRefs} from '../screens';

// ~31.8 s  (0.5 transition + 0.8 phone slide-in + 5 steps: 5.5 / 5.5 / 6.5 / 7 / 6)
export default makeScene2D(function* (view) {
  view.fill(C.cream);
  yield* fadeTransition(0.5);

  const phone = createRef<Rect>();
  const screen = createRef<Rect>();
  const finger = createRef<Circle>();
  const cap = makeCaption();

  const role = createRef<Rect>();
  const buyerCard = createRef<Rect>();
  const home = createRef<Rect>();
  const card1 = createRef<Rect>();
  const detail: DetailRefs = {
    root: createRef<Rect>(),
    qty: createRef<Txt>(),
    total: createRef<Txt>(),
    plus: createRef<Circle>(),
    cta: createRef<Rect>(),
  };
  const co: CheckoutRefs = {
    root: createRef<Rect>(),
    voucher: createRef<Txt>(),
    applied: createRef<Rect>(),
    chips: [createRef<Rect>(), createRef<Rect>(), createRef<Rect>()],
    pay: createRef<Rect>(),
  };
  const order: OrderRefs = {
    root: createRef<Rect>(),
    badge: createRef<Circle>(),
    check: createRef<any>(),
    qr: createRef<Rect>(),
    code: createRef<any>(),
  };

  view.add(
    <>
      <Circle x={-440} y={40} size={900} fill={C.ol} opacity={0.07} />
      <Phone ref={phone} screen={screen} x={-440} y={900} scale={1.08} />
      <CaptionView cap={cap} x={380} y={-10} />
    </>,
  );
  screen().add(BRole(role, buyerCard));
  screen().add(BHome(home, card1));
  screen().add(BDetail(detail));
  screen().add(BCheckout(co));
  screen().add(BOrder(order));
  screen().add(<Finger ref={finger} x={0} y={320} />);

  const step = (n: number) => `${t('bStep')} · ${n}/5`;
  const select = function* (i: number) {
    yield* all(
      ...co.chips.map((c, j) =>
        all(
          c().stroke(j === i ? C.ol : C.ln, 0.2),
          c().lineWidth(j === i ? 4 : 2, 0.2),
          c().fill(j === i ? '#f4f3dc' : '#ffffff', 0.2),
        ),
      ),
    );
  };

  yield* phone().y(0, 0.8, easeOutCubic); // 0.8

  // 1 · choose role  (5.5 s)
  let s = useTime();
  yield* all(swap(null, role()), setCaption(cap, step(1), t('b1t'), t('b1b')));
  yield* waitFor(1.5);
  yield* tap(finger(), 0, -60);
  yield* holdUntil(s, 5.5);

  // 2 · browse  (5.5 s)
  s = useTime();
  yield* all(swap(role(), home()), setCaption(cap, step(2), t('b2t'), t('b2b')));
  yield* waitFor(1.0);
  yield* card1().scale(1.04, 0.3);
  yield* card1().scale(1, 0.3);
  yield* waitFor(0.8);
  yield* tap(finger(), 0, -84);
  yield* holdUntil(s, 5.5);

  // 3 · surprise pack  (6.5 s)
  s = useTime();
  yield* all(swap(home(), detail.root()), setCaption(cap, step(3), t('b3t'), t('b3b')));
  yield* waitFor(1.6);
  yield* tap(finger(), 142, 160);
  yield* all(detail.qty().text('2', 0.3), detail.total().text('Rp30.000', 0.5));
  yield* waitFor(0.8);
  yield* tap(finger(), 0, 298);
  yield* holdUntil(s, 6.5);

  // 4 · checkout  (7 s)
  s = useTime();
  yield* all(swap(detail.root(), co.root()), setCaption(cap, step(4), t('b4t'), t('b4b')));
  yield* waitFor(0.5);
  yield* all(co.voucher().text('SDG12', 0.7), delay(0.5, co.applied().opacity(1, 0.3)));
  yield* tap(finger(), 0, 104, 0.4);
  yield* select(1);
  yield* tap(finger(), 100, 104, 0.35);
  yield* select(2);
  yield* tap(finger(), -100, 104, 0.35);
  yield* select(0);
  yield* waitFor(0.3);
  yield* tap(finger(), 0, 286);
  yield* holdUntil(s, 7);

  // 5 · pickup code  (6 s)
  s = useTime();
  yield* all(swap(co.root(), order.root()), setCaption(cap, step(5), t('b5t'), t('b5b')), finger().opacity(0, 0.3));
  yield* all(order.badge().scale(1, 0.5, easeOutBack), delay(0.3, order.check().end(1, 0.4)));
  yield* order.qr().scale(1, 0.6, easeOutBack);
  yield* order.code().opacity(1, 0.5);
  yield* holdUntil(s, 6);
});
