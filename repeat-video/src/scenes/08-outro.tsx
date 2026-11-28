import {Circle, Line, Rect, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, easeOutBack, easeOutCubic, fadeTransition, sequence, waitFor} from '@motion-canvas/core';
import {t} from '../copy';
import {C, Logo, T} from '../lib';

// ~7.0 s
export default makeScene2D(function* (view) {
  view.fill(C.cream);
  yield* fadeTransition(0.5); // 0.5

  const logo = createRef<any>();
  const title = createRef<any>();
  const foot = createRef<any>();
  const steps = [createRef<Rect>(), createRef<Rect>(), createRef<Rect>()];
  const texts = [t('o1'), t('o2'), t('o3')];

  view.add(
    <>
      <Circle x={-900} y={500} size={900} fill={C.ol} opacity={0.07} />
      <Circle x={950} y={-480} size={900} fill={C.yl} opacity={0.1} />
      <Logo ref={logo} w={720} y={-240} opacity={0} scale={0.8} />
      <T ref={title} text={t('oTitle')} y={-10} fontSize={60} fontWeight={800} opacity={0} />
      {texts.map((txt, i) => (
        <Rect ref={steps[i]} x={-470 + i * 470} y={140} width={420} height={104} radius={52} fill={'#fff'} stroke={C.ln} lineWidth={3} scale={0}>
          <Circle x={-150} size={60} fill={[C.ol, C.gold, C.rd][i]}>
            <T text={String(i + 1)} fontSize={32} fontWeight={800} fill={i === 1 ? C.ink : '#fff'} />
          </Circle>
          <T text={txt} x={20} fontSize={30} fontWeight={700} />
        </Rect>
      ))}
      <Line points={[[-250, 140], [-210, 140]]} stroke={C.mu} lineWidth={6} endArrow arrowSize={14} lineCap={'round'} />
      <Line points={[[220, 140], [260, 140]]} stroke={C.mu} lineWidth={6} endArrow arrowSize={14} lineCap={'round'} />
      <T ref={foot} text={t('oFoot')} y={320} fontSize={26} fontWeight={500} fill={C.body} opacity={0} />
    </>,
  );

  yield* all(logo().opacity(1, 0.5), logo().scale(1, 0.7, easeOutBack)); // 0.7
  yield* all(title().opacity(1, 0.5), title().y(-20, 0.5, easeOutCubic)); // 0.5
  yield* sequence(0.25, ...steps.map(s => s().scale(1, 0.5, easeOutBack))); // 1.0
  yield* foot().opacity(1, 0.5); // 0.5
  yield* waitFor(3.8);
});
