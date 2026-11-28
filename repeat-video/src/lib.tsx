import {
  Circle,
  Img,
  ImgProps,
  Layout,
  Line,
  Node,
  NodeProps,
  Rect,
  Txt,
  TxtProps,
} from '@motion-canvas/2d';
import {
  Reference,
  all,
  createRef,
  easeInOutCubic,
  easeOutCubic,
  range,
  useTime,
  waitFor,
} from '@motion-canvas/core';
import logoSrc from './assets/logo.png';

// ---------------------------------------------------------------- palette
// Taken from www/css/style.css of the RepEAT app.
export const C = {
  ol: '#8b8934', // olive (brand)
  cream: '#f8f7f3',
  ink: '#262626',
  mu: '#a6a69e',
  yl: '#f0b840',
  rd: '#ec754d',
  ln: '#dedbd0',
  gold: '#e0b80a', // logo "EAT"
  white: '#ffffff',
  body: '#5c5b54',
};

export const FONT = 'Inter, "Helvetica Neue", Arial, sans-serif';

// ---------------------------------------------------------------- text
export const T = (p: TxtProps) => (
  <Txt fontFamily={FONT} fill={C.ink} fontWeight={600} {...p} />
);

// ---------------------------------------------------------------- logo
export const Logo = ({w = 800, ...rest}: ImgProps & {w?: number}) => (
  <Img {...rest} src={logoSrc} width={w} />
);

export const Wordmark = ({size = 40, ...rest}: NodeProps & {size?: number}) => (
  <Node {...rest}>
    <T text="REP" fill={C.ol} fontWeight={900} fontSize={size} x={-size * 1.1} />
    <T text="EAT" fill={C.gold} fontWeight={900} fontSize={size} x={size * 1.1} />
  </Node>
);

// ---------------------------------------------------------------- bakery art
export const Donut = ({hole = C.cream, ...rest}: NodeProps & {hole?: string}) => (
  <Node {...rest}>
    <Circle size={96} fill={'#c98b4a'} />
    <Circle size={80} fill={'#f29bb4'} />
    <Circle size={28} fill={hole} />
    <Rect x={-22} y={-24} width={12} height={5} radius={3} rotation={30} fill={'#fff'} />
    <Rect x={20} y={-14} width={12} height={5} radius={3} rotation={-40} fill={'#ffd35c'} />
    <Rect x={-26} y={14} width={12} height={5} radius={3} rotation={-20} fill={'#7ad0c0'} />
    <Rect x={14} y={26} width={12} height={5} radius={3} rotation={60} fill={'#fff'} />
  </Node>
);

export const Loaf = (p: NodeProps) => (
  <Node {...p}>
    <Rect width={140} height={68} radius={34} fill={'#d9964a'} />
    <Rect width={120} height={50} y={-4} radius={26} fill={'#e6aa5e'} />
    <Rect x={-30} width={9} height={28} radius={5} rotation={22} fill={'#f6d08a'} />
    <Rect x={0} width={9} height={28} radius={5} rotation={22} fill={'#f6d08a'} />
    <Rect x={30} width={9} height={28} radius={5} rotation={22} fill={'#f6d08a'} />
  </Node>
);

export const Bun = (p: NodeProps) => (
  <Node {...p}>
    <Circle size={92} fill={'#d9964a'} />
    <Circle size={70} fill={'#e8ae66'} y={-4} />
    <Circle size={18} fill={'#f6d08a'} x={-14} y={-18} />
  </Node>
);

export const Bag = (p: NodeProps) => (
  <Node {...p}>
    <Rect width={110} height={130} radius={10} fill={'#c9a06b'} />
    <Rect y={-58} width={110} height={26} radius={[10, 10, 0, 0]} fill={'#b58a55'} />
    <Rect y={-44} width={110} height={5} fill={'#a37a47'} />
    <T text="?" fontSize={70} fontWeight={900} fill={'#fff'} y={12} />
  </Node>
);

// ---------------------------------------------------------------- tiny UI bits
export const Pill = ({
  text,
  fill = C.ol,
  color = '#fff',
  size = 18,
  ...rest
}: NodeProps & {text: string; fill?: string; color?: string; size?: number}) => (
  <Rect {...rest} layout padding={[6, 16]} radius={999} fill={fill}>
    <T text={text} fontSize={size} fill={color} fontWeight={700} />
  </Rect>
);

export const Check = ({
  color = '#fff',
  s = 1,
  ...rest
}: {color?: string; s?: number} & Record<string, any>) => (
  <Line
    {...rest}
    points={[
      [-18 * s, 2 * s],
      [-5 * s, 16 * s],
      [20 * s, -14 * s],
    ]}
    stroke={color}
    lineWidth={9 * s}
    lineCap={'round'}
    lineJoin={'round'}
  />
);

export const QR = ({size = 180, seed = 11, ...rest}: NodeProps & {size?: number; seed?: number}) => {
  const N = 21;
  const u = size / N;
  const dark = (r: number, c: number) => {
    const fr = r < 7 || r >= N - 7;
    const fc = c < 7 || c >= N - 7;
    if (fr && fc && !(r >= N - 7 && c >= N - 7)) {
      const lr = r < 7 ? r : r - (N - 7);
      const lc = c < 7 ? c : c - (N - 7);
      return lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
    }
    return (r * 31 + c * 17 + r * c * seed) % 7 < 3;
  };
  const cells = range(N * N)
    .filter(i => dark(Math.floor(i / N), i % N))
    .map(i => (
      <Rect
        x={((i % N) - (N - 1) / 2) * u}
        y={(Math.floor(i / N) - (N - 1) / 2) * u}
        width={u + 0.6}
        height={u + 0.6}
        fill={C.ink}
      />
    ));
  return <Node {...rest}>{cells}</Node>;
};

// ---------------------------------------------------------------- phone mockup
// Screens (336 x 716) are added into `screen`; it clips its children.
export const Phone = ({screen, ...rest}: NodeProps & {screen: Reference<Rect>}) => (
  <Rect
    {...rest}
    width={360}
    height={740}
    radius={54}
    fill={'#1b1b1b'}
    shadowColor={'#00000044'}
    shadowBlur={70}
    shadowOffset={[0, 26]}
  >
    <Rect ref={screen} width={336} height={716} radius={42} fill={C.cream} clip />
    <Rect y={-340} width={104} height={24} radius={12} fill={'#1b1b1b'} />
  </Rect>
);

// ---------------------------------------------------------------- caption panel
export type Caption = {
  root: Reference<Layout>;
  step: Reference<Txt>;
  title: Reference<Txt>;
  body: Reference<Txt>;
};

export const makeCaption = (): Caption => ({
  root: createRef<Layout>(),
  step: createRef<Txt>(),
  title: createRef<Txt>(),
  body: createRef<Txt>(),
});

export const CaptionView = ({cap, ...rest}: NodeProps & {cap: Caption}) => (
  <Layout
    ref={cap.root}
    {...rest}
    layout
    direction={'column'}
    gap={24}
    alignItems={'start'}
    width={780}
    opacity={0}
  >
    <Rect layout padding={[8, 20]} radius={999} fill={C.ol}>
      <T ref={cap.step} text="" fontSize={22} fill={'#fff'} fontWeight={800} letterSpacing={3} />
    </Rect>
    <T ref={cap.title} text="" fontSize={64} fontWeight={800} />
    <T ref={cap.body} text="" fontSize={32} fontWeight={500} fill={C.body} width={760} textWrap lineHeight={46} />
  </Layout>
);

export function* setCaption(cap: Caption, step: string, title: string, body: string) {
  yield* cap.root().opacity(0, 0.2);
  cap.step().text(step);
  cap.title().text(title);
  cap.body().text(body);
  const base = cap.root().y();
  cap.root().y(base + 14);
  yield* all(cap.root().opacity(1, 0.4), cap.root().y(base, 0.4, easeOutCubic));
}

// ---------------------------------------------------------------- finger + screen helpers
export const Finger = (p: NodeProps) => (
  <Circle {...p} size={58} fill={'#8b893444'} stroke={C.ol} lineWidth={4} opacity={0} zIndex={50} />
);

export function* tap(f: Circle, x: number, y: number, move = 0.55) {
  yield* all(f.position([x, y], move, easeInOutCubic), f.opacity(1, 0.2));
  yield* f.scale(0.72, 0.12);
  yield* f.scale(1, 0.15);
}

export function* swap(from: Node | null, to: Node, dir = 1) {
  to.x(46 * dir);
  const anims = [to.opacity(1, 0.38), to.x(0, 0.38, easeOutCubic)];
  if (from) {
    anims.push(from.opacity(0, 0.3), from.x(-46 * dir, 0.3));
  }
  yield* all(...anims);
}

// Makes a step last exactly `seconds` (counted from `start = useTime()`), so scene length is predictable.
export function* holdUntil(start: number, seconds: number) {
  const left = seconds - (useTime() - start);
  if (left > 0) {
    yield* waitFor(left);
  }
}
