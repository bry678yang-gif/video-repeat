import {Circle, Rect, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createSignal, easeOutBack, easeOutCubic, fadeTransition, sequence, waitFor} from '@motion-canvas/core';
import {t} from '../copy';
import {C, Pill, T} from '../lib';

const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ~10.0 s
export default makeScene2D(function* (view) {
  view.fill(C.ol);
  yield* fadeTransition(0.5); // 0.5

  // Same formulas as the app's IMPACT_PARAMS: 0.4 kg food per unit, 2.5 kg CO2e per kg.
  const portions = createSignal(0);
  const rupiah = createSignal(0);
  const co2 = createSignal(0);

  const title = createRef<any>();
  const note = createRef<any>();
  const stats = [createRef<Rect>(), createRef<Rect>(), createRef<Rect>()];
  const safety = [createRef<Rect>(), createRef<Rect>(), createRef<Rect>()];

  const statX = [-540, 0, 540];
  const values = [() => `${Math.round(portions())}`, () => `Rp${fmt(rupiah())}`, () => `${co2().toFixed(1)} kg`];
  const labels = [t('im1'), t('im2'), t('im3')];
  const sfText = [t('sf1'), t('sf2'), t('sf3')];
  const sfColor = [C.rd, C.gold, C.cream];

  view.add(
    <>
      <Circle x={900} y={-500} size={900} fill={'#ffffff'} opacity={0.06} />
      <T ref={title} text={t('imTitle')} y={-390} fontSize={76} fontWeight={800} fill={C.cream} opacity={0} />
      {statX.map((x, i) => (
        <Rect ref={stats[i]} x={x} y={-150} width={470} height={290} radius={36} fill={C.cream} scale={0}>
          <T text={values[i]} y={-30} fontSize={i === 1 ? 84 : 110} fontWeight={900} fill={C.ol} />
          <T text={labels[i]} y={80} fontSize={28} fontWeight={600} fill={C.body} />
        </Rect>
      ))}
      <T ref={note} text={t('imNote')} y={70} fontSize={30} fontWeight={500} fill={C.cream} width={1500} textWrap textAlign={'center'} opacity={0} />
      {sfText.map((txt, i) => (
        <Rect ref={safety[i]} x={-600 + i * 600} y={250} width={560} height={130} radius={26} fill={'#ffffff22'} scale={0}>
          <Circle x={-225} size={26} fill={sfColor[i]} />
          <T text={txt} x={20} fontSize={28} fontWeight={700} fill={C.cream} width={400} textWrap textAlign={'left'} />
        </Rect>
      ))}
      <Pill text="demo" x={820} y={-390} size={20} fill={C.yl} color={C.ink} />
    </>,
  );

  yield* title().opacity(1, 0.6); // 0.6
  yield* sequence(0.25, ...stats.map(s => s().scale(1, 0.5, easeOutBack))); // 1.0
  yield* all(portions(24, 1.8, easeOutCubic), rupiah(360000, 1.8, easeOutCubic), co2(24, 1.8, easeOutCubic)); // 1.8
  yield* note().opacity(1, 0.5); // 0.5
  yield* waitFor(0.8);
  yield* sequence(0.3, ...safety.map(s => s().scale(1, 0.5, easeOutBack))); // 1.1
  yield* waitFor(3.7);
});
