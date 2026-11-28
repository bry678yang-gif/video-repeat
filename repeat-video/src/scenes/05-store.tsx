import {Circle, Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, chain, createRef, delay, easeInOutCubic, easeOutBack, easeOutCubic, fadeTransition, useTime, waitFor} from '@motion-canvas/core';
import {t, u} from '../copy';
import {C, CaptionView, Finger, Phone, holdUntil, makeCaption, setCaption, swap, tap} from '../lib';
import {SCreate, SCreateRefs, SDash, SDashRefs, SResult, SResultRefs, SScan, SScanRefs} from '../screens';

// ~23.2 s  (0.5 transition + 0.8 phone slide-in + 4 steps: 6 / 5.5 / 5 / 5.5)
export default makeScene2D(function* (view) {
  view.fill(C.cream);
  yield* fadeTransition(0.5);

  const phone = createRef<Rect>();
  const screen = createRef<Rect>();
  const finger = createRef<Circle>();
  const cap = makeCaption();

  const dash: SDashRefs = {
    root: createRef<Rect>(),
    create: createRef<Rect>(),
    scan: createRef<Rect>(),
    status: createRef<Rect>(),
    statusTxt: createRef<Txt>(),
  };
  const cr: SCreateRefs = {
    root: createRef<Rect>(),
    seg: createRef<Rect>(),
    segB: createRef<Txt>(),
    name: createRef<Txt>(),
    qty: createRef<Txt>(),
    price: createRef<Txt>(),
    save: createRef<Rect>(),
    hint: createRef<Txt>(),
    toast: createRef<Rect>(),
  };
  const sc: SScanRefs = {
    root: createRef<Rect>(),
    beam: createRef<Rect>(),
    qr: createRef<Rect>(),
    code: createRef<Txt>(),
    verify: createRef<Rect>(),
  };
  const rs: SResultRefs = {
    root: createRef<Rect>(),
    disc: createRef<Circle>(),
    tick: createRef<any>(),
    cross: createRef<Node>(),
    title: createRef<Txt>(),
    sub: createRef<Txt>(),
  };

  view.add(
    <>
      <Circle x={-440} y={40} size={900} fill={C.gold} opacity={0.08} />
      <Phone ref={phone} screen={screen} x={-440} y={900} scale={1.08} />
      <CaptionView cap={cap} x={380} y={-10} />
    </>,
  );
  screen().add(SDash(dash));
  screen().add(SCreate(cr));
  screen().add(SScan(sc));
  screen().add(SResult(rs));
  screen().add(<Finger ref={finger} x={0} y={320} />);

  const step = (n: number) => `${t('sStep')} · ${n}/4`;

  yield* phone().y(0, 0.8, easeOutCubic); // 0.8

  // 1 · create listing (6 s)
  let s = useTime();
  yield* all(swap(null, dash.root()), setCaption(cap, step(1), t('s1t'), t('s1b')));
  yield* waitFor(0.8);
  yield* tap(finger(), -76, -92);
  yield* swap(dash.root(), cr.root());
  yield* tap(finger(), 74, -212, 0.45);
  yield* all(cr.seg().x(74, 0.3), cr.segB().fill(C.ink, 0.2));
  yield* all(cr.name().text('Chocolate donut', 0.8), cr.qty().text('6', 0.5), cr.price().text('Rp9.000', 0.5));
  yield* holdUntil(s, 6);

  // 2 · validation (5.5 s)
  s = useTime();
  yield* setCaption(cap, step(2), t('s2t'), t('s2b'));
  yield* cr.qty().text('0', 0.3);
  yield* tap(finger(), 0, 196, 0.5);
  yield* all(
    cr.hint().opacity(1, 0.3),
    chain(cr.save().x(-8, 0.06), cr.save().x(8, 0.08), cr.save().x(-6, 0.08), cr.save().x(0, 0.06)),
  );
  yield* waitFor(0.4);
  yield* tap(finger(), 0, -6, 0.5);
  yield* all(cr.qty().text('6', 0.3), cr.hint().opacity(0, 0.3));
  yield* tap(finger(), 0, 196, 0.45);
  yield* cr.toast().opacity(1, 0.3);
  yield* holdUntil(s, 5.5);

  // 3 · scan QR (5 s)
  s = useTime();
  yield* all(swap(cr.root(), sc.root()), setCaption(cap, step(3), t('s3t'), t('s3b')), finger().opacity(0, 0.3));
  yield* all(sc.beam().y(110, 1.0, easeInOutCubic), delay(0.5, sc.qr().opacity(1, 0.4)));
  yield* sc.code().text('BR4K2M', 0.9);
  yield* holdUntil(s, 5);

  // 4 · verified once (5.5 s)
  s = useTime();
  yield* all(swap(sc.root(), rs.root()), setCaption(cap, step(4), t('s4t'), t('s4b')));
  yield* all(rs.disc().scale(1, 0.5, easeOutBack), delay(0.3, rs.tick().end(1, 0.4)));
  yield* waitFor(1.4);
  yield* all(
    rs.disc().fill(C.rd, 0.3),
    rs.tick().opacity(0, 0.2),
    rs.cross().opacity(1, 0.3),
    rs.title().text(u('Rejected', 'Ditolak'), 0.4),
    rs.sub().text(u('BR4K2M: code already used', 'BR4K2M: kode sudah dipakai'), 0.5),
  );
  yield* holdUntil(s, 5.5);
});
