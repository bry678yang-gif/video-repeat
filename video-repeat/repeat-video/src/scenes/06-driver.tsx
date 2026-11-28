import {Circle, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, easeOutBack, easeOutCubic, fadeTransition, useTime, waitFor} from '@motion-canvas/core';
import {t} from '../copy';
import {C, CaptionView, Finger, Phone, holdUntil, makeCaption, setCaption, swap, tap} from '../lib';
import {DOrders, DOrdersRefs, DTrack, DTrackRefs} from '../screens';

// ~12.3 s  (0.5 transition + 0.8 phone slide-in + 2 steps of 5.5)
export default makeScene2D(function* (view) {
  view.fill(C.cream);
  yield* fadeTransition(0.5);

  const phone = createRef<Rect>();
  const screen = createRef<Rect>();
  const finger = createRef<Circle>();
  const cap = makeCaption();

  const ord: DOrdersRefs = {
    root: createRef<Rect>(),
    track: createRef<Rect>(),
    knob: createRef<Circle>(),
    status: createRef<Txt>(),
    card: createRef<Rect>(),
    accept: createRef<Rect>(),
  };
  const trk: DTrackRefs = {
    root: createRef<Rect>(),
    dots: [createRef<Circle>(), createRef<Circle>(), createRef<Circle>()],
    rail: createRef<any>(),
    scan: createRef<Rect>(),
    done: createRef<Rect>(),
  };

  view.add(
    <>
      <Circle x={-440} y={40} size={900} fill={C.rd} opacity={0.07} />
      <Phone ref={phone} screen={screen} x={-440} y={900} scale={1.08} />
      <CaptionView cap={cap} x={380} y={-10} />
    </>,
  );
  screen().add(DOrders(ord));
  screen().add(DTrack(trk));
  screen().add(<Finger ref={finger} x={0} y={320} />);

  const step = (n: number) => `${t('dStep')} · ${n}/2`;

  yield* phone().y(0, 0.8, easeOutCubic);

  // 1 · online + accept (5.5 s)
  let s = useTime();
  yield* all(swap(null, ord.root()), setCaption(cap, step(1), t('d1t'), t('d1b')));
  yield* waitFor(0.8);
  yield* tap(finger(), 118, -262);
  yield* all(
    ord.track().fill(C.ol, 0.3),
    ord.knob().x(15, 0.3),
    ord.status().text('Online', 0.3),
    ord.status().fill(C.ol, 0.3),
  );
  yield* all(ord.card().opacity(1, 0.4), ord.card().scale(1, 0.4, easeOutBack));
  yield* waitFor(1.0);
  yield* tap(finger(), 72, 72);
  yield* holdUntil(s, 5.5);

  // 2 · deliver + QR handoff (5.5 s)
  s = useTime();
  yield* all(swap(ord.root(), trk.root()), setCaption(cap, step(2), t('d2t'), t('d2b')));
  yield* trk.dots[0]().fill(C.ol, 0.3);
  yield* all(trk.rail().end(0.5, 0.5), trk.dots[1]().fill(C.ol, 0.5));
  yield* all(trk.rail().end(1, 0.5), trk.dots[2]().fill(C.ol, 0.5));
  yield* tap(finger(), 0, 150);
  yield* trk.done().opacity(1, 0.4);
  yield* holdUntil(s, 5.5);
});
