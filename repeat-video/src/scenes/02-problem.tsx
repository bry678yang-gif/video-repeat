import {Circle, Line, Node, Rect, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  createRef,
  delay,
  easeInCubic,
  easeOutBack,
  fadeTransition,
  sequence,
  waitFor,
} from '@motion-canvas/core';
import {t} from '../copy';
import {Bun, C, Donut, Loaf, Pill, T, Wordmark} from '../lib';

// ~12.0 s
export default makeScene2D(function* (view) {
  const BG = '#22261c';
  view.fill(BG);
  yield* fadeTransition(0.5); // 0.5

  const p1 = createRef<any>();
  const p2 = createRef<any>();
  const p3 = createRef<any>();
  const clock = createRef<any>();
  const closing = createRef<any>();
  const bin = createRef<Rect>();
  const shelf = createRef<Node>();
  const line = createRef<Line>();
  const badge = createRef<Rect>();
  const sdg = createRef<any>();
  const homeX = [-650, -530, -410, -290, -170, -50];
  const items = homeX.map(() => createRef<Node>());
  const people = [createRef<Node>(), createRef<Node>(), createRef<Node>()];

  const headline = {
    y: -300,
    fontSize: 56,
    fontWeight: 800,
    fill: C.cream,
    width: 1500,
    textWrap: true,
    textAlign: 'center' as const,
    opacity: 0,
  };

  view.add(
    <>
      <T ref={p1} text={t('p1')} {...headline} />
      <T ref={p2} text={t('p2')} {...headline} />
      <T ref={p3} text={t('p3')} {...headline} />
      <T ref={clock} text="20:45" x={-330} y={-135} fontSize={88} fontWeight={800} fill={C.yl} opacity={0} />
      <Pill ref={closing} text={t('closing')} x={-330} y={-60} fill={C.rd} size={22} opacity={0} />
      <Node ref={shelf} opacity={0}>
        <Rect x={-330} y={122} width={780} height={18} radius={9} fill={'#6b5a3c'} />
        <Rect x={-690} y={200} width={14} height={160} fill={'#6b5a3c'} />
        <Rect x={30} y={200} width={14} height={160} fill={'#6b5a3c'} />
      </Node>
      <Node ref={items[0]} x={homeX[0]} y={66} opacity={0}><Loaf /></Node>
      <Node ref={items[1]} x={homeX[1]} y={66} opacity={0}><Donut hole={BG} /></Node>
      <Node ref={items[2]} x={homeX[2]} y={66} opacity={0}><Bun /></Node>
      <Node ref={items[3]} x={homeX[3]} y={66} opacity={0}><Donut hole={BG} /></Node>
      <Node ref={items[4]} x={homeX[4]} y={66} opacity={0}><Loaf /></Node>
      <Node ref={items[5]} x={homeX[5]} y={66} opacity={0}><Bun /></Node>
      <Rect ref={bin} x={520} y={190} width={200} height={230} radius={[10, 10, 30, 30]} fill={'#4a4f44'} zIndex={5}>
        <Rect y={-125} width={230} height={26} radius={10} fill={'#5d6356'} />
        <T text="x" y={10} fontSize={90} fontWeight={900} fill={'#2d3128'} />
      </Rect>
      <Line ref={line} points={[[100, 70], [290, 70]]} stroke={C.yl} lineWidth={8} endArrow arrowSize={22} lineCap={'round'} end={0} />
      <Rect ref={badge} x={195} y={0} width={170} height={54} radius={27} fill={C.cream} scale={0}>
        <Wordmark size={24} />
      </Rect>
      <Pill ref={sdg} text={t('sdg')} x={0} y={340} fill={C.ol} size={26} opacity={0} />
    </>,
  );

  // people (neighbours) on the right
  const px = [380, 510, 640];
  people.forEach((r, i) =>
    view.add(
      <Node ref={r} x={px[i]} y={60} scale={0}>
        <Circle y={-34} size={50} fill={'#e8c9a0'} />
        <Rect y={22} width={78} height={64} radius={[34, 34, 8, 8]} fill={[C.ol, C.yl, C.rd][i]} />
        <Pill y={-92} text="Rp15.000" size={16} fill={C.cream} color={C.ink} />
      </Node>,
    ),
  );

  // 1) evening, the shelf is still full
  yield* all(shelf().opacity(1, 0.7), p1().opacity(1, 0.7), ...items.map(i => i().opacity(1, 0.7)), clock().opacity(1, 0.7)); // 0.7
  yield* all(clock().text('21:00', 1.2), closing().opacity(1, 0.6)); // 1.2
  yield* waitFor(0.4);

  // 2) everything unsold goes to the bin
  yield* sequence(
    0.25,
    ...items.map((it, i) =>
      all(it().position([520 + (i - 2.5) * 14, 190], 0.8, easeInCubic), it().rotation(160, 0.8), it().scale(0.75, 0.8)),
    ),
  ); // 2.05

  // 3) the other side of the story
  yield* all(p1().opacity(0, 0.4), bin().opacity(0, 0.5), clock().opacity(0, 0.4), closing().opacity(0, 0.4)); // 0.5
  items.forEach((it, i) => {
    it().position([homeX[i], 66]);
    it().rotation(0);
    it().scale(1);
    it().opacity(0);
  });
  yield* all(...items.map(i => i().opacity(1, 0.6)), p2().opacity(1, 0.6)); // 0.6
  yield* sequence(0.2, ...people.map(p => p().scale(1, 0.5, easeOutBack))); // 0.9
  yield* waitFor(0.6);

  // 4) RepEAT connects them
  yield* all(p2().opacity(0, 0.4), delay(0.2, p3().opacity(1, 0.5))); // 0.7
  yield* all(line().end(1, 0.8), delay(0.3, badge().scale(1, 0.6, easeOutBack))); // 0.9
  yield* waitFor(1.0);
  yield* sdg().opacity(1, 0.6); // 0.6
  yield* waitFor(1.4);
});
