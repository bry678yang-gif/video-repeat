import {Circle, Img, Node, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, easeOutBack, easeOutCubic, sequence, waitFor} from '@motion-canvas/core';
import {t} from '../copy';
import {Bun, C, Donut, Loaf, Logo, T} from '../lib';

// ~8.0 s
export default makeScene2D(function* (view) {
  view.fill(C.cream);

  const logo = createRef<Img>();
  const tag = createRef<any>();
  const sub = createRef<any>();
  const arts = [createRef<Node>(), createRef<Node>(), createRef<Node>(), createRef<Node>()];

  view.add(
    <>
      <Circle x={-900} y={-480} size={900} fill={C.ol} opacity={0.07} />
      <Circle x={950} y={520} size={1000} fill={C.yl} opacity={0.1} />
      <Donut ref={arts[0]} x={-640} y={-210} scale={0} rotation={-40} />
      <Loaf ref={arts[1]} x={650} y={230} scale={0} rotation={12} />
      <Bun ref={arts[2]} x={-560} y={260} scale={0} />
      <Donut ref={arts[3]} x={610} y={-250} scale={0} rotation={30} />
      <Logo ref={logo} w={900} y={-50} opacity={0} scale={0.7} />
      <T ref={tag} text={t('tagline')} y={190} fontSize={52} fontWeight={800} fill={C.ink} opacity={0} />
      <T ref={sub} text={t('tagsub')} y={262} fontSize={32} fontWeight={500} fill={C.body} opacity={0} />
    </>,
  );

  // little bakery items bounce in while the logo appears
  yield sequence(
    0.15,
    ...arts.map(a => all(a().scale(1, 0.7, easeOutBack), a().rotation(0, 0.9))),
  );

  yield* all(logo().opacity(1, 0.5), logo().scale(1, 0.9, easeOutBack)); // 0.9
  yield* all(tag().opacity(1, 0.7), tag().y(180, 0.7, easeOutCubic)); // 0.7
  yield* all(sub().opacity(1, 0.6), sub().y(252, 0.6, easeOutCubic)); // 0.6

  yield* waitFor(5.2);
  yield* all(logo().opacity(0, 0.6), tag().opacity(0, 0.6), sub().opacity(0, 0.6)); // 0.6
});
