import {Circle, Line, Node, Rect, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  createRef,
  easeOutBack,
  fadeTransition,
  sequence,
  waitFor,
} from '@motion-canvas/core';
import {t} from '../copy';
import {Bun, C, Loaf, Pill, QR, T} from '../lib';

// ~11.0 s
export default makeScene2D(function* (view) {
  view.fill(C.cream);
  yield* fadeTransition(0.5); // 0.5

  const title = createRef<any>();
  const cards = [createRef<Rect>(), createRef<Rect>(), createRef<Rect>()];
  const arrows = [createRef<Line>(), createRef<Line>()];
  const roleLabel = createRef<any>();
  const chips = [createRef<Rect>(), createRef<Rect>(), createRef<Rect>()];

  const cardX = [-540, 0, 540];
  const heads = [t('ov1'), t('ov2'), t('ov3')];
  const subs = [t('ov1s'), t('ov2s'), t('ov3s')];

  view.add(
    <>
      <T ref={title} text={t('ovTitle')} y={-380} fontSize={76} fontWeight={800} opacity={0} />
      {cardX.map((x, i) => (
        <Rect
          ref={cards[i]}
          x={x}
          y={-70}
          width={440}
          height={400}
          radius={36}
          fill={'#fff'}
          stroke={C.ln}
          lineWidth={3}
          shadowColor={'#00000018'}
          shadowBlur={30}
          shadowOffset={[0, 12]}
          scale={0}
        >
          <Circle x={-170} y={-150} size={64} fill={C.ol}>
            <T text={String(i + 1)} fontSize={34} fontWeight={800} fill={'#fff'} />
          </Circle>
          <T text={heads[i]} y={110} fontSize={36} fontWeight={800} />
          <T text={subs[i]} y={160} fontSize={26} fontWeight={500} fill={C.body} />
        </Rect>
      ))}
      <Line ref={arrows[0]} points={[[-306, -70], [-234, -70]]} stroke={C.ol} lineWidth={8} endArrow arrowSize={20} lineCap={'round'} end={0} />
      <Line ref={arrows[1]} points={[[234, -70], [306, -70]]} stroke={C.ol} lineWidth={8} endArrow arrowSize={20} lineCap={'round'} end={0} />
      <T ref={roleLabel} text={t('roles')} y={250} fontSize={36} fontWeight={600} fill={C.body} opacity={0} />
      <Pill ref={chips[0]} text={t('buyer')} x={-230} y={330} size={32} fill={C.ol} scale={0} />
      <Pill ref={chips[1]} text={t('store')} x={0} y={330} size={32} fill={C.gold} color={C.ink} scale={0} />
      <Pill ref={chips[2]} text={t('driver')} x={230} y={330} size={32} fill={C.rd} scale={0} />
    </>,
  );

  // art inside the three cards
  const c0 = cards[0]();
  const c1 = cards[1]();
  const c2 = cards[2]();
  c0.add(<Loaf x={-40} y={-40} scale={0.9} />);
  c0.add(<Bun x={70} y={-30} scale={0.8} />);
  c0.add(<Rect x={15} y={10} width={220} height={12} radius={6} fill={'#6b5a3c'} />);
  c1.add(<Circle x={0} y={-35} size={130} fill={C.yl}><T text="Rp" fontSize={56} fontWeight={900} fill={C.ink} /></Circle>);
  c1.add(<Pill text="SDG12" x={0} y={55} size={20} fill={C.ol} />);
  c2.add(<Rect x={0} y={-40} width={170} height={170} radius={16} fill={'#fff'} stroke={C.ln} lineWidth={3}><QR size={140} /></Rect>);

  yield* title().opacity(1, 0.6); // 0.6
  yield* sequence(0.5, ...cards.map(c => c().scale(1, 0.6, easeOutBack))); // 1.6
  yield* all(arrows[0]().end(1, 0.5), arrows[1]().end(1, 0.5)); // 0.5
  yield* waitFor(0.8);

  // highlight the three steps one after another
  for (const c of cards) {
    yield* c().scale(1.06, 0.3);
    yield* c().scale(1, 0.3);
  } // 1.8

  yield* roleLabel().opacity(1, 0.5); // 0.5
  yield* sequence(0.3, ...chips.map(c => c().scale(1, 0.5, easeOutBack))); // 1.1
  yield* waitFor(3.1);
});
