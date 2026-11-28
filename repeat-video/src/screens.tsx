import {Circle, Line, Node, NodeProps, Rect, Txt} from '@motion-canvas/2d';
import {Reference} from '@motion-canvas/core';
import {u} from './copy';
import {Bag, C, Check, Donut, Loaf, Pill, QR, T, Wordmark} from './lib';

type R<X> = Reference<X>;
const L = {offset: [-1, 0] as [number, number]};
const RIGHT = {offset: [1, 0] as [number, number]};

// ---------------------------------------------------------------- shared bits
const DemoBanner = (p: NodeProps) => (
  <Rect {...p} width={336} height={34} fill={C.yl}>
    <T
      text={u('DEMO MODE · data & payments are simulated', 'MODE DEMO · data & pembayaran simulasi')}
      fontSize={12}
      fontWeight={800}
    />
  </Rect>
);

const Btn = ({
  text,
  fill = C.ol,
  color = '#fff',
  w = 296,
  h = 54,
  ...rest
}: NodeProps & {text: string; fill?: string; color?: string; w?: number; h?: number}) => (
  <Rect {...rest} width={w} height={h} radius={h / 2} fill={fill}>
    <T text={text} fontSize={18} fontWeight={800} fill={color} />
  </Rect>
);

const Nav = ({active}: {active: number}) => {
  const labels = [u('Home', 'Beranda'), u('Store', 'Toko'), u('Orders', 'Pesanan'), 'Menu'];
  return (
    <Rect y={328} width={336} height={60} fill={'#fff'} zIndex={4}>
      {labels.map((l, i) => (
        <Node x={-123 + i * 82}>
          <Circle y={-9} size={14} fill={i === active ? C.ol : C.ln} />
          <T text={l} y={13} fontSize={11} fontWeight={i === active ? 800 : 600} fill={i === active ? C.ol : C.mu} />
        </Node>
      ))}
    </Rect>
  );
};

// ================================================================ BUYER
const RoleCard = ({
  name,
  sub,
  color,
  ...rest
}: NodeProps & {name: string; sub: string; color: string}) => (
  <Rect {...rest} width={290} height={92} radius={24} fill={'#fff'} stroke={C.ln} lineWidth={2}>
    <Circle x={-100} size={54} fill={color} />
    <T text={name} x={-56} y={-14} {...L} fontSize={24} fontWeight={800} />
    <T text={sub} x={-56} y={16} {...L} fontSize={14} fontWeight={500} fill={C.body} />
  </Rect>
);

export const BRole = (root: R<Rect>, buyer: R<Rect>) => (
  <Rect ref={root} width={336} height={716} opacity={0}>
    <DemoBanner y={-296} />
    <Wordmark y={-215} size={38} />
    <T y={-150} text={u('Who are you today?', 'Kamu sebagai siapa?')} fontSize={22} fontWeight={700} />
    <RoleCard ref={buyer} y={-60} color={C.ol} name={u('Buyer', 'Pembeli')} sub={u('Find cheap surplus food', 'Cari sisa makanan murah')} />
    <RoleCard y={50} color={C.gold} name={u('Store', 'Toko')} sub={u('List end-of-day leftovers', 'Jual sisa akhir hari')} />
    <RoleCard y={160} color={C.rd} name="Driver" sub={u('Deliver nearby orders', 'Antar pesanan sekitar')} />
    <T y={290} text={u('Reset demo', 'Reset demo')} fontSize={15} fill={C.mu} />
  </Rect>
);

const Listing = ({
  art,
  tint,
  name,
  store,
  meta,
  price,
  left,
  ...rest
}: NodeProps & {art: any; tint: string; name: string; store: string; meta: string; price: string; left: string}) => (
  <Rect {...rest} width={304} height={112} radius={22} fill={'#fff'} stroke={C.ln} lineWidth={2}>
    <Rect x={-106} width={80} height={80} radius={18} fill={tint}>
      {art}
    </Rect>
    <T text={name} x={-52} y={-30} {...L} fontSize={16} fontWeight={800} />
    <T text={store} x={-52} y={-8} {...L} fontSize={12} fontWeight={500} fill={C.body} />
    <T text={meta} x={-52} y={14} {...L} fontSize={11} fontWeight={600} fill={C.mu} />
    <T text={price} x={140} y={36} {...RIGHT} fontSize={17} fontWeight={800} fill={C.ol} />
    <Pill text={left} x={106} y={-34} size={11} fill={C.yl} color={C.ink} />
  </Rect>
);

export const BHome = (root: R<Rect>, firstCard: R<Rect>) => (
  <Rect ref={root} width={336} height={716} opacity={0}>
    <T text={u('Good evening, Dinda', 'Selamat malam, Dinda')} x={-148} y={-268} {...L} fontSize={20} fontWeight={800} />
    <Circle x={132} y={-268} size={38} fill={C.ol}>
      <T text="D" fontSize={18} fontWeight={800} fill={'#fff'} />
    </Circle>
    <Rect y={-212} width={296} height={44} radius={22} fill={'#fff'} stroke={C.ln} lineWidth={2}>
      <T text={u('Search bread, donuts, stores…', 'Cari roti, donat, toko…')} x={-130} {...L} fontSize={15} fill={C.mu} fontWeight={500} />
    </Rect>
    <T text={u('Nearest', 'Terdekat')} x={-148} y={-158} {...L} fontSize={18} fontWeight={800} />
    <Pill text={u('See all', 'Lihat Semua')} x={108} y={-158} size={12} fill={'#ebe9df'} color={C.ink} />
    <Listing
      ref={firstCard}
      y={-84}
      tint={'#f7e3b5'}
      art={<Bag scale={0.5} />}
      name={u('Surprise Pack', 'Paket Kejutan')}
      store="Roti Bahagia Darmo"
      meta={u('0.4 km · pickup 20:00–21:00', '0,4 km · ambil 20:00–21:00')}
      price="Rp15.000"
      left={u('5 left', 'sisa 5')}
    />
    <Listing
      y={44}
      tint={'#fbd5df'}
      art={<Donut hole={'#fbd5df'} scale={0.7} />}
      name={u('Chocolate Donut', 'Donat Cokelat')}
      store="Donat Kenanga"
      meta={u('1.1 km · pickup 20:30–21:30', '1,1 km · ambil 20:30–21:30')}
      price="Rp9.000"
      left={u('6 left', 'sisa 6')}
    />
    <Listing
      y={172}
      tint={'#e3ecc2'}
      art={<Loaf scale={0.5} />}
      name={u('Sourdough Loaf', 'Roti Sourdough')}
      store="Toko Roti Ngagel"
      meta={u('1.8 km · pickup 20:00–21:00', '1,8 km · ambil 20:00–21:00')}
      price="Rp22.000"
      left={u('2 left', 'sisa 2')}
    />
    <Nav active={0} />
  </Rect>
);

export type DetailRefs = {root: R<Rect>; qty: R<Txt>; total: R<Txt>; plus: R<Circle>; cta: R<Rect>};

export const BDetail = (r: DetailRefs) => (
  <Rect ref={r.root} width={336} height={716} opacity={0}>
    <Rect y={-243} width={336} height={230} fill={'#f7e3b5'}>
      <Bag y={14} scale={1.5} />
    </Rect>
    <T text={u('Surprise Pack', 'Paket Kejutan')} x={-148} y={-100} {...L} fontSize={26} fontWeight={800} />
    <T text="Roti Bahagia Darmo · 0.4 km" x={-148} y={-68} {...L} fontSize={14} fontWeight={500} fill={C.body} />
    <T text="Rp15.000" x={-148} y={-26} {...L} fontSize={34} fontWeight={900} fill={C.ol} />
    <Pill text={u('Contents stay a surprise', 'Isi tetap kejutan')} x={-40} y={28} size={13} fill={'#ebe9df'} color={C.ink} />
    <T text={u('Same-day surplus only', 'Hanya sisa hari yang sama')} x={-148} y={72} {...L} fontSize={14} fontWeight={600} fill={C.body} />
    <T text={u('Pickup window 20:00–21:00', 'Jam ambil 20:00–21:00')} x={-148} y={98} {...L} fontSize={14} fontWeight={600} fill={C.body} />
    <T text={u('Quantity', 'Jumlah')} x={-148} y={160} {...L} fontSize={17} fontWeight={700} />
    <Circle x={62} y={160} size={36} fill={'#ebe9df'}>
      <T text="–" fontSize={22} fontWeight={800} />
    </Circle>
    <T ref={r.qty} text="1" x={102} y={160} fontSize={20} fontWeight={800} />
    <Circle ref={r.plus} x={142} y={160} size={36} fill={C.ol}>
      <T text="+" fontSize={22} fontWeight={800} fill={'#fff'} />
    </Circle>
    <T text="Total" x={-148} y={226} {...L} fontSize={17} fontWeight={700} />
    <T ref={r.total} text="Rp15.000" x={148} y={226} {...RIGHT} fontSize={22} fontWeight={900} />
    <Btn ref={r.cta} y={298} text={u('Continue', 'Lanjut')} />
  </Rect>
);

export type CheckoutRefs = {
  root: R<Rect>;
  voucher: R<Txt>;
  applied: R<Rect>;
  chips: R<Rect>[];
  pay: R<Rect>;
};

export const BCheckout = (r: CheckoutRefs) => {
  const methods = [u('Card', 'Kartu'), 'QRIS', u('Cash', 'Tunai')];
  return (
    <Rect ref={r.root} width={336} height={716} opacity={0}>
      <DemoBanner y={-296} />
      <T text="Checkout" x={-148} y={-250} {...L} fontSize={26} fontWeight={800} />
      <Rect y={-196} width={296} height={44} radius={22} fill={'#ebe9df'}>
        <Rect x={-74} width={142} height={36} radius={18} fill={'#fff'} />
        <T text={u('Pickup', 'Ambil')} x={-74} fontSize={15} fontWeight={800} />
        <T text={u('Deliver', 'Antar')} x={74} fontSize={15} fontWeight={600} fill={C.body} />
      </Rect>
      <Rect y={-110} width={296} height={84} radius={20} fill={'#fff'} stroke={C.ln} lineWidth={2}>
        <T text="2× Surprise Pack" x={-130} y={-16} {...L} fontSize={16} fontWeight={800} />
        <T text="Roti Bahagia Darmo" x={-130} y={10} {...L} fontSize={13} fontWeight={500} fill={C.body} />
        <T text="Rp30.000" x={130} y={-16} {...RIGHT} fontSize={16} fontWeight={800} />
      </Rect>
      <Rect y={-14} width={296} height={50} radius={16} stroke={C.ol} lineWidth={2} lineDash={[8, 6]}>
        <T text="Voucher" x={-130} {...L} fontSize={14} fontWeight={600} fill={C.body} />
        <T ref={r.voucher} text="" x={-40} {...L} fontSize={17} fontWeight={800} fill={C.ol} />
        <Pill ref={r.applied} text={u('Applied', 'Terpakai')} x={100} size={12} opacity={0} />
      </Rect>
      <T text={u('Payment (simulated)', 'Pembayaran (simulasi)')} x={-148} y={52} {...L} fontSize={15} fontWeight={700} />
      {methods.map((m, i) => (
        <Rect ref={r.chips[i]} x={-100 + i * 100} y={104} width={92} height={46} radius={16} fill={i === 0 ? '#f4f3dc' : '#fff'} stroke={i === 0 ? C.ol : C.ln} lineWidth={i === 0 ? 4 : 2}>
          <T text={m} fontSize={15} fontWeight={800} fill={C.ink} />
        </Rect>
      ))}
      <T text="Total" x={-148} y={206} {...L} fontSize={17} fontWeight={700} />
      <T text="Rp30.000" x={148} y={206} {...RIGHT} fontSize={24} fontWeight={900} />
      <Btn ref={r.pay} y={286} text={u('Pay (simulation)', 'Bayar (simulasi)')} />
    </Rect>
  );
};

export type OrderRefs = {
  root: R<Rect>;
  badge: R<Circle>;
  check: R<Line>;
  qr: R<Rect>;
  code: R<Node>;
};

export const BOrder = (r: OrderRefs) => (
  <Rect ref={r.root} width={336} height={716} opacity={0}>
    <Circle ref={r.badge} y={-232} size={86} fill={C.ol} scale={0}>
      <Check ref={r.check} s={1.2} end={0} />
    </Circle>
    <T text={u('Order placed', 'Pesanan dibuat')} y={-160} fontSize={26} fontWeight={800} />
    <T text="Roti Bahagia Darmo · 2×" y={-130} fontSize={14} fontWeight={500} fill={C.body} />
    <Rect ref={r.qr} y={-20} width={214} height={214} radius={22} fill={'#fff'} stroke={C.ln} lineWidth={2} scale={0}>
      <QR size={170} />
    </Rect>
    <Node ref={r.code} opacity={0}>
      <T text={u('PICKUP CODE', 'KODE AMBIL')} y={118} fontSize={12} fontWeight={700} fill={C.mu} letterSpacing={2} />
      <T text="BR4K2M" y={156} fontSize={42} fontWeight={900} letterSpacing={8} fill={C.ol} />
      <T text={u('Pickup today 20:00–21:00', 'Ambil hari ini 20:00–21:00')} y={206} fontSize={14} fontWeight={600} fill={C.body} />
      <Pill text={u('Ordered', 'Dipesan')} y={246} size={14} fill={C.yl} color={C.ink} />
    </Node>
  </Rect>
);

// ================================================================ STORE
export type SDashRefs = {root: R<Rect>; create: R<Rect>; scan: R<Rect>; status: R<Rect>; statusTxt: R<Txt>};

export const SDash = (r: SDashRefs) => (
  <Rect ref={r.root} width={336} height={716} opacity={0}>
    <T text="Roti Bahagia Darmo" x={-148} y={-262} {...L} fontSize={21} fontWeight={800} />
    <T text={u('Store dashboard', 'Dasbor toko')} x={-148} y={-236} {...L} fontSize={13} fontWeight={500} fill={C.body} />
    {[
      [u('Listings', 'Listing'), '2'],
      [u('Orders', 'Pesanan'), '1'],
      [u('Picked up', 'Diambil'), '0'],
    ].map(([a, b], i) => (
      <Rect x={-100 + i * 100} y={-176} width={92} height={64} radius={16} fill={'#fff'} stroke={C.ln} lineWidth={2}>
        <T text={b} y={-10} fontSize={24} fontWeight={900} fill={C.ol} />
        <T text={a} y={16} fontSize={11} fontWeight={600} fill={C.body} />
      </Rect>
    ))}
    <Btn ref={r.create} x={-76} y={-92} w={140} h={48} text={u('+ New listing', '+ Buat listing')} />
    <Btn ref={r.scan} x={76} y={-92} w={140} h={48} text="Scan QR" fill={C.gold} color={C.ink} />
    <T text={u('Incoming orders', 'Pesanan masuk')} x={-148} y={-40} {...L} fontSize={17} fontWeight={800} />
    <Rect ref={r.status} y={34} width={296} height={96} radius={20} fill={'#fff'} stroke={C.ln} lineWidth={2}>
      <T text="BR4K2M" x={-130} y={-22} {...L} fontSize={20} fontWeight={900} />
      <T text="2× Surprise Pack · Rp30.000" x={-130} y={6} {...L} fontSize={13} fontWeight={500} fill={C.body} />
      <T ref={r.statusTxt} text={u('Ordered', 'Dipesan')} x={130} y={-22} {...RIGHT} fontSize={14} fontWeight={800} fill={C.rd} />
      <T text={u('Pickup 20:00–21:00', 'Ambil 20:00–21:00')} x={-130} y={30} {...L} fontSize={12} fontWeight={600} fill={C.mu} />
    </Rect>
    <Nav active={0} />
  </Rect>
);

export type SCreateRefs = {
  root: R<Rect>;
  seg: R<Rect>;
  segB: R<Txt>;
  name: R<Txt>;
  qty: R<Txt>;
  price: R<Txt>;
  save: R<Rect>;
  hint: R<Txt>;
  toast: R<Rect>;
};

export const SCreate = (r: SCreateRefs) => {
  const Row = ({y, label, val}: {y: number; label: string; val: R<Txt>}) => (
    <Rect y={y} width={296} height={46} radius={14} fill={'#fff'} stroke={C.ln} lineWidth={2}>
      <T text={label} x={-130} {...L} fontSize={13} fontWeight={600} fill={C.body} />
      <T ref={val} text="" x={130} {...RIGHT} fontSize={17} fontWeight={800} />
    </Rect>
  );
  return (
    <Rect ref={r.root} width={336} height={716} opacity={0}>
      <T text={u('New listing', 'Listing baru')} x={-148} y={-262} {...L} fontSize={24} fontWeight={800} />
      <Rect y={-212} width={296} height={42} radius={21} fill={'#ebe9df'}>
        <Rect ref={r.seg} x={-74} width={142} height={34} radius={17} fill={'#fff'} />
        <T text={u('Surprise Pack', 'Paket Kejutan')} x={-74} fontSize={13} fontWeight={800} />
        <T ref={r.segB} text={u('Chosen Item', 'Item Pilihan')} x={74} fontSize={13} fontWeight={600} fill={C.body} />
      </Rect>
      <Rect y={-140} width={296} height={70} radius={18} stroke={C.mu} lineWidth={2} lineDash={[8, 6]}>
        <Rect x={-30} width={34} height={24} radius={6} fill={C.mu} />
        <Circle x={-30} size={12} fill={C.cream} />
        <T text={u('Add photo', 'Tambah foto')} x={0} {...L} fontSize={14} fontWeight={700} fill={C.body} />
      </Rect>
      <Row y={-60} label={u('Product name', 'Nama produk')} val={r.name} />
      <Row y={-6} label={u('Quantity', 'Jumlah')} val={r.qty} />
      <Row y={48} label={u('Price', 'Harga')} val={r.price} />
      <Rect y={102} width={296} height={46} radius={14} fill={'#fff'} stroke={C.ln} lineWidth={2}>
        <T text={u('Pickup window', 'Jam ambil')} x={-130} {...L} fontSize={13} fontWeight={600} fill={C.body} />
        <T text="20:00 – 21:00" x={130} {...RIGHT} fontSize={17} fontWeight={800} />
      </Rect>
      <Btn ref={r.save} y={196} text={u('Save listing', 'Simpan listing')} />
      <T ref={r.hint} text={u('Quantity must be above 0', 'Jumlah harus lebih dari 0')} y={250} fontSize={14} fontWeight={700} fill={C.rd} opacity={0} />
      <Rect ref={r.toast} y={296} layout padding={[8, 18]} radius={999} fill={C.ol} opacity={0}>
        <T text={u('Now visible to buyers', 'Kini tampil untuk pembeli')} fontSize={14} fontWeight={800} fill={'#fff'} />
      </Rect>
    </Rect>
  );
};

export type SScanRefs = {root: R<Rect>; beam: R<Rect>; qr: R<Rect>; code: R<Txt>; verify: R<Rect>};

export const SScan = (r: SScanRefs) => (
  <Rect ref={r.root} width={336} height={716} opacity={0}>
    <Rect y={-120} width={336} height={476} fill={'#20231c'}>
      <Rect ref={r.qr} y={-8} width={240} height={240} radius={20} fill={'#fff'} opacity={0}>
        <QR size={190} />
      </Rect>
      <Rect y={-8} width={250} height={250} radius={26} stroke={C.yl} lineWidth={6} />
      <Rect ref={r.beam} y={-120} width={230} height={5} radius={3} fill={C.yl} />
      <T text={u('Point at the buyer’s QR', 'Arahkan ke QR pembeli')} y={-196} fontSize={15} fontWeight={700} fill={'#fff'} />
    </Rect>
    <T text={u('Or type the code', 'Atau ketik kodenya')} x={-148} y={158} {...L} fontSize={14} fontWeight={700} fill={C.body} />
    <Rect y={206} width={296} height={52} radius={16} fill={'#fff'} stroke={C.ln} lineWidth={2}>
      <T ref={r.code} text="" fontSize={24} fontWeight={900} letterSpacing={6} />
    </Rect>
    <Btn ref={r.verify} y={294} text="Verify" fill={C.gold} color={C.ink} />
  </Rect>
);

export type SResultRefs = {
  root: R<Rect>;
  disc: R<Circle>;
  tick: R<Line>;
  cross: R<Node>;
  title: R<Txt>;
  sub: R<Txt>;
};

export const SResult = (r: SResultRefs) => (
  <Rect ref={r.root} width={336} height={716} opacity={0}>
    <Circle ref={r.disc} y={-90} size={140} fill={C.ol} scale={0}>
      <Check ref={r.tick} s={1.8} end={0} />
      <Node ref={r.cross} opacity={0}>
        <Line points={[[-26, -26], [26, 26]]} stroke={'#fff'} lineWidth={14} lineCap={'round'} />
        <Line points={[[26, -26], [-26, 26]]} stroke={'#fff'} lineWidth={14} lineCap={'round'} />
      </Node>
    </Circle>
    <T ref={r.title} text={u('Picked up', 'Diambil')} y={30} fontSize={34} fontWeight={900} />
    <T ref={r.sub} text="BR4K2M" y={78} fontSize={18} fontWeight={600} fill={C.body} width={280} textWrap textAlign={'center'} />
  </Rect>
);

// ================================================================ DRIVER
export type DOrdersRefs = {
  root: R<Rect>;
  track: R<Rect>;
  knob: R<Circle>;
  status: R<Txt>;
  card: R<Rect>;
  accept: R<Rect>;
};

export const DOrders = (r: DOrdersRefs) => (
  <Rect ref={r.root} width={336} height={716} opacity={0}>
    <T text="Driver" x={-148} y={-262} {...L} fontSize={26} fontWeight={800} />
    <T ref={r.status} text="Offline" x={50} y={-262} fontSize={14} fontWeight={800} fill={C.mu} />
    <Rect ref={r.track} x={118} y={-262} width={64} height={34} radius={17} fill={C.ln}>
      <Circle ref={r.knob} x={-15} size={26} fill={'#fff'} />
    </Rect>
    <Rect ref={r.card} y={-40} width={300} height={300} radius={24} fill={'#fff'} stroke={C.ln} lineWidth={2} opacity={0} scale={0.9}>
      <T text="Roti Bahagia Darmo" x={-132} y={-120} {...L} fontSize={18} fontWeight={800} />
      <T text={u('Pickup from 20:00', 'Ambil mulai 20:00')} x={-132} y={-92} {...L} fontSize={13} fontWeight={500} fill={C.body} />
      <Line points={[[-132, -66], [132, -66]]} stroke={C.ln} lineWidth={2} />
      <T text={u('Deliver to', 'Antar ke')} x={-132} y={-44} {...L} fontSize={12} fontWeight={600} fill={C.mu} />
      <T text="Jl. Ngagel Madya 12" x={-132} y={-22} {...L} fontSize={16} fontWeight={700} />
      <T text={u('Note: please ring the bell', 'Catatan: tolong bunyikan bel')} x={-132} y={6} {...L} fontSize={13} fontWeight={500} fill={C.body} />
      <Pill text={u('Cash', 'Tunai')} x={-92} y={50} size={13} fill={C.yl} color={C.ink} />
      <T text={u('Fee Rp8.000 · 2 km', 'Ongkir Rp8.000 · 2 km')} x={132} y={50} {...RIGHT} fontSize={14} fontWeight={800} fill={C.ol} />
      <Btn x={-68} y={112} w={124} h={46} text={u('Route', 'Rute')} fill={'#ebe9df'} color={C.ink} />
      <Btn ref={r.accept} x={72} y={112} w={140} h={46} text={u('Accept', 'Terima')} />
    </Rect>
    <Rect y={328} width={336} height={60} fill={'#fff'}>
      <T text="Order" x={-100} fontSize={12} fontWeight={800} fill={C.ol} />
      <T text={u('Deliveries', 'Antaran')} x={0} fontSize={12} fontWeight={600} fill={C.mu} />
      <T text={u('History', 'Riwayat')} x={100} fontSize={12} fontWeight={600} fill={C.mu} />
    </Rect>
  </Rect>
);

export type DTrackRefs = {
  root: R<Rect>;
  dots: R<Circle>[];
  rail: R<Line>;
  scan: R<Rect>;
  done: R<Rect>;
};

export const DTrack = (r: DTrackRefs) => {
  const labels = [
    u('Order assigned', 'Order ditugaskan'),
    u('On the way to buyer', 'Dalam perjalanan'),
    u('Handed off with QR', 'Serah terima dengan QR'),
  ];
  return (
    <Rect ref={r.root} width={336} height={716} opacity={0}>
      <T text={u('Delivery', 'Antaran')} x={-148} y={-262} {...L} fontSize={26} fontWeight={800} />
      <Line y={-120} points={[[-100, -60], [-100, 100]]} stroke={C.ln} lineWidth={6} lineCap={'round'} />
      <Line ref={r.rail} points={[[-100, -180], [-100, -20]]} stroke={C.ol} lineWidth={6} lineCap={'round'} end={0} />
      {labels.map((l, i) => (
        <Node y={-180 + i * 80}>
          <Circle ref={r.dots[i]} x={-100} size={34} fill={C.ln}>
            <Check s={0.6} />
          </Circle>
          <T text={l} x={-60} {...L} fontSize={17} fontWeight={700} />
        </Node>
      ))}
      <Btn ref={r.scan} y={150} text={u('Scan handoff QR', 'Scan QR serah terima')} fill={C.gold} color={C.ink} />
      <Rect ref={r.done} y={230} layout padding={[10, 20]} radius={999} fill={C.ol} opacity={0}>
        <T text={u('Delivered · cash collected', 'Terkirim · tunai ditagih')} fontSize={15} fontWeight={800} fill={'#fff'} />
      </Rect>
    </Rect>
  );
};
