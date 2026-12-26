import { FLOOR as F, mix, type Brush, type Scene } from './paint'
import { Moto, Saloon } from './vehicles'

const INK = '#17130f', CREAM = '#fff3d6', YELLOW = '#f7b500', RED = '#b8492b', LAGOON = '#12877f'
const each = <V,>(n: number, f: (i: number) => V) => Array.from({ length: n }, (_, i) => f(i))

/** Two-tone wall: every shop in town gets an oil-paint band at the bottom. */
const Wall = (b: Brush, x: number, y: number, w: number, top: string, band: string, bandH = 120) => (
  <g>
    {b.R(x, y, w, F - y, top)}
    {b.R(x, F - bandH, w, bandH, band)}
    {b.R(x, F - bandH - 5, w, 6, mix(band, '#000000', 0.35))}
    {b.R(x + w - 16, y, 16, F - y, mix(top, '#000000', 0.16))}
    {b.Dust(x, w)}
  </g>
)

const Board = (b: Brush, x: number, y: number, w: number, h: number, bg: string, rim: string) => (
  <g>
    {b.R(x + 7, y + 9, w, h, '#17130f')}
    {b.Raw(x, y, w, h, b.sign(rim))}
    {b.Raw(x + 8, y + 8, w - 16, h - 16, b.sign(bg))}
  </g>
)

const flashget: Scene = (b) => (
  <g>
    {Wall(b, 40, 330, 620, '#2a5282', '#1d3a5f')}
    {b.Tin(40, 262, 620, 72, '#a7a296')}
    {Board(b, 84, 352, 532, 104, YELLOW, INK)}
    {b.T('FLASHGET', 350, 434, 80, 'Bowlby One', '#17130f', '#e5532d', { w: 476 })}
    {b.R(196, 482, 300, F - 482, '#0f1b2b')}
    {b.Raw(208, 494, 276, F - 494, b.pane('#16283f', '#c98a35'))}
    {b.R(486, 474, 132, F - 474, '#c9582c')}
    {each(6, (i) => <g key={i}>{b.R(492 + i * 21, 480, 4, F - 480, '#8f3a1b')}</g>)}
    {b.R(180, 466, 446, 12, INK)}
    {b.Crate(226, 618, 80, 72)}{b.Crate(312, 630, 66, 60, '#d49a52')}{b.Crate(386, 612, 84, 78, '#b27a3c')}
    {b.Crate(244, 556, 66, 62, '#d49a52')}{b.Crate(330, 574, 60, 56)}
    {b.T('Transit rapide', 118, 520, 22, 'Knewave', CREAM, undefined, { w: 126 })}
    {b.L('M116 540L116 618M88 592L116 622L144 592', YELLOW, 15)}
    {b.Crate(28, 640, 64, 56)}{b.Crate(560, 636, 70, 62, '#d49a52')}{b.Crate(570, 584, 56, 52)}
    {b.Person(520, { shirt: '#f7b500', legs: '#2c3e57', pose: 'carry' })}
    {b.Crate(492, 528, 56, 44, '#b27a3c')}
    {b.Lamp(344, 468)}
  </g>
)

const serena: Scene = (b) => (
  <g>
    {b.Mango(610, 380)}
    {b.R(70, 372, 14, F - 372, '#6b4a30')}{b.R(520, 372, 14, F - 372, '#6b4a30')}
    {b.R(84, 470, 436, F - 470, '#1f6b4e')}{b.R(84, 590, 436, 100, '#0f4a36')}{b.Dust(84, 436)}
    {b.R(120, 500, 150, 84, '#f3e3bd')}
    {b.T('4 APPLIS', 195, 536, 25, 'Bungee', '#0f4a36')}
    {b.T('1 trajet', 195, 568, 25, 'Knewave', RED)}
    {b.Win(320, 506, 96, 72, '#e8b04a')}
    {b.Tin(64, 330, 480, 56, '#b56b45')}
    {Board(b, 100, 232, 400, 104, '#0f4a36', '#e8b04a')}
    {b.T('Serena', 300, 312, 74, 'Rammetto One', CREAM, '#c9582c', { w: 330 })}
    {b.R(120, 336, 8, 26, INK)}{b.R(468, 336, 8, 26, INK)}
    <Moto b={b} x={70} color="#c3262a" y={F + 14} />
    <Moto b={b} x={240} color="#1d5fa8" y={F + 14} />
    <Moto b={b} x={408} color="#e8b04a" y={F + 14} />
    {b.Person(300, { shirt: '#f7b500', legs: '#2b3346', pose: 'sit', y: F - 6, hat: '#c3262a' })}
    {b.Person(212, { shirt: '#ffffff', legs: '#5a4632', pose: 'wave' })}
    {b.Person(592, { shirt: '#e36a8b', legs: '#e36a8b', dress: true, hair: 'braids', flip: true })}
    {b.Lamp(300, 398)}
  </g>
)

const Bottle = ({ b, x, y, w, h, col }: { b: Brush; x: number; y: number; w: number; h: number; col: string }) => (
  <g>{b.R(x + w * 0.32, y - 15, w * 0.36, 16, '#d9a33a')}{b.R(x, y, w, h, col)}{b.R(x + 4, y + 5, w * 0.22, h - 12, mix(col, '#ffffff', 0.5))}</g>
)
const maisha: Scene = (b) => (
  <g>
    {Wall(b, 50, 300, 540, '#c22741', '#7c1024', 96)}
    {b.P([[36, 304], [60, 262], [580, 262], [604, 304]], '#f2b84b')}
    {b.R(36, 300, 568, 12, '#7c1024')}
    {b.T('Maisha', 320, 412, 118, 'Shrikhand', CREAM, '#5c0a19', { w: 400 })}
    {b.L('M160 434Q320 458 484 430', '#f2b84b', 7)}
    {[84, 412].map((x, i) => (
      <g key={i}>
        <path d={`M${x - 8} 672V520a77 60 0 0 1 154 0V672Z`} fill={b.c('#f2b84b')} />
        <path d={`M${x} 664V522a69 52 0 0 1 138 0V664Z`} fill={b.pane('#4a1622', '#ffcf86')} />
        {b.R(x, 600, 138, 6, '#7c1024')}
        <Bottle b={b} x={x + 12} y={556} w={30} h={44} col="#d98a1f" />
        <Bottle b={b} x={x + 54} y={544} w={34} h={56} col="#8d3a63" />
        <Bottle b={b} x={x + 100} y={562} w={26} h={38} col="#2f7f73" />
        <Bottle b={b} x={x + 18} y={626} w={26} h={36} col="#c95a35" />
        <Bottle b={b} x={x + 56} y={630} w={40} h={32} col="#e8b04a" />
        <Bottle b={b} x={x + 106} y={622} w={22} h={40} col="#6a4a9a" />
      </g>
    ))}
    {b.R(252, 500, 128, F - 500, '#f2b84b')}{b.Raw(262, 510, 108, F - 510, b.pane('#32101a', '#ffbf6b'))}
    {b.T('OUVERT', 316, 546, 21, 'Bungee', CREAM, INK)}
    {b.Person(318, { shirt: '#6aa7b8', legs: '#6aa7b8', dress: true, hair: 'bun', k: 1.02, y: F + 4 })}
    {b.Person(44, { shirt: '#f3e3bd', legs: '#34495e', flip: true })}
    {b.Lamp(68, 480)}{b.Lamp(572, 480)}
  </g>
)

const Dress = ({ b, x, col, trim }: { b: Brush; x: number; col: string; trim: string }) => (
  <g>
    {b.L(`M${x} 560V${F - 26}`, '#8a6a48', 5)}{b.L(`M${x - 16} ${F - 24}H${x + 16}`, '#8a6a48', 5)}
    {b.P([[x - 17, 540], [x + 17, 540], [x + 11, 578], [x + 32, 650], [x - 32, 650], [x - 11, 578]], col)}
    {b.R(x - 12, 574, 24, 7, trim)}{b.R(x - 29, 634, 58, 7, trim)}
    {b.C(x, 526, 11, '#c9a27a')}
  </g>
)
const gaetan: Scene = (b) => (
  <g>
    {Wall(b, 50, 296, 560, '#f3a3b6', '#e36a8b', 70)}
    {b.R(38, 282, 584, 20, '#24121a')}
    {b.T('Gaëtan', 330, 372, 74, 'Chango', '#24121a', CREAM, { w: 330 })}
    {b.T('des Filles', 330, 424, 44, 'Chango', '#a3182f', undefined, { w: 270 })}
    {b.R(82, 480, 330, 180, '#24121a')}{b.Raw(92, 490, 310, 162, b.pane('#54303d', '#ffd9a0'))}
    <Dress b={b} x={140} col="#f7b500" trim="#c3262a" />
    <Dress b={b} x={220} col="#12877f" trim="#fff3d6" />
    <Dress b={b} x={300} col="#c3262a" trim="#f7b500" />
    <g>{b.L('M352 520H396', '#8a6a48', 5)}{b.R(356, 522, 16, 62, '#4a3fb5')}{b.R(377, 522, 16, 54, '#fff3d6')}</g>
    {b.R(446, 480, 122, F - 480, '#24121a')}{b.Raw(456, 490, 102, F - 490, b.pane('#6b3c4b', '#ffcf86'))}
    {b.Awning(74, 440, 500, 40, '#fff3d6', '#24121a', 12)}
    {b.Person(508, { shirt: '#fff3d6', legs: '#c3262a', dress: true, hair: 'braids', y: F + 4 })}
    {b.Person(620, { shirt: '#4a3fb5', legs: '#17130f', pose: 'wave', flip: true, hair: 'bun' })}
    {b.Lamp(330, 268, 80)}
  </g>
)

const paiements: Scene = (b) => {
  const ops = ['#0a4ea1', '#635bff', '#ff7900', '#ffcc00', '#2f9e5b', '#f5a623', '#c3262a']
  return (
    <g>
      {b.Palm(70, 350, -26)}
      {b.R(272, 366, 12, F - 366, '#e9e1cf')}
      {b.P([[96, 414], [168, 336], [278, 300], [388, 336], [460, 414]], YELLOW)}
      {b.P([[96, 414], [168, 336], [278, 300], [208, 414]], '#ffd34d')}
      {b.P([[278, 300], [348, 414], [460, 414], [388, 336]], '#dd9c00')}
      {each(6, (i) => <path key={i} d={`M${96 + i * 60.6} 412q30 40 60.6 0Z`} fill={b.c(i % 2 ? '#b8492b' : '#17130f')} />)}
      {b.C(278, 298, 7, INK)}
      {b.T('CALL-BOX', 279, 396, 38, 'Bungee', INK, undefined, { w: 196 })}
      {b.Person(200, { shirt: LAGOON, legs: '#2b3346', y: F - 22, hair: 'bun' })}
      {b.R(134, 578, 292, 112, YELLOW)}
      {b.T('7 paiements', 280, 624, 34, 'Bungee', INK, undefined, { w: 252 })}
      {ops.map((o, i) => <g key={i}>{b.R(146 + i * 39, 640, 32, 26, o)}</g>)}
      {b.Dust(134, 292)}
      {b.R(120, 560, 320, 18, '#8a5a34')}
      {b.R(320, 528, 24, 34, '#22252b')}{b.R(323, 532, 18, 24, '#7fd0c8')}{b.R(354, 540, 46, 20, '#c3262a')}
      {b.Person(486, { shirt: '#c9582c', legs: '#34495e', flip: true })}
      {b.L('M470 626L452 616', '#5a3420', 8)}
      {b.Lamp(278, 440, 110)}
    </g>
  )
}

const mboa: Scene = (b) => (
  <g>
    {b.Mango(824, 350, 0.95)}
    {Wall(b, 60, 400, 690, '#ecd9a8', '#b8492b', 92)}
    {b.Tin(60, 330, 690, 76, '#8f3f26')}
    {b.P([[318, 340], [404, 262], [490, 340]], '#ecd9a8')}{b.P([[304, 344], [404, 250], [504, 344], [490, 344], [404, 266], [318, 344]], '#6f2d1a')}
    {b.C(404, 312, 19, CREAM)}{b.L('M404 312V300M404 312L412 316', INK, 3)}
    {b.R(196, 412, 418, 58, '#1b2a4a')}
    {b.T('ÉCOLE MBOA', 405, 458, 50, 'Ranchers', CREAM, undefined, { w: 372 })}
    {b.Win(92, 500, 88, 74, '#1b2a4a')}{b.Win(216, 500, 88, 74, '#1b2a4a')}{b.Win(508, 500, 88, 74, '#1b2a4a')}{b.Win(632, 500, 88, 74, '#1b2a4a')}
    {b.R(350, 492, 110, F - 492, '#1b2a4a')}{b.Raw(360, 502, 90, F - 502, b.pane('#22262b', '#ffcf86'))}
    {b.R(366, 540, 78, 54, '#1f4a35')}{b.T('2 + 2', 405, 576, 24, 'Knewave', CREAM)}
    {b.R(26, 262, 7, F - 262, '#d9d3c2')}
    <g className="flag">{b.R(33, 268, 26, 52, '#1c7a45')}{b.R(59, 268, 26, 52, '#c3262a')}{b.R(85, 268, 26, 52, '#f7c600')}{b.T('★', 72, 303, 22, 'serif', '#f7c600')}</g>
    {b.Person(150, { shirt: '#7fb2dc', legs: '#1b2a4a', k: 0.8 })}
    {b.Person(200, { shirt: '#7fb2dc', legs: '#1b2a4a', k: 0.76, dress: true, hair: 'bun', pose: 'wave' })}
    {b.Person(556, { shirt: '#7fb2dc', legs: '#1b2a4a', k: 0.82, flip: true })}
    {b.Person(608, { shirt: '#7fb2dc', legs: '#1b2a4a', k: 0.74, dress: true, hair: 'braids' })}
    {b.Person(478, { shirt: '#fff3d6', legs: '#5a4632' })}
  </g>
)

const d0: Scene = (b) => (
  <g>
    {b.Mango(60, 300, 0.8)}{b.Banana(872, 1.1)}{b.Banana(800, 0.8)}
    {b.R(20, 500, 860, 190, '#d0693f')}
    {b.R(20, 500, 860, 10, '#e8926a')}
    {each(15, (i) => <g key={i}>{b.R(30 + i * 60, 452, 6, 56, '#7a5a3c')}</g>)}
    {b.L('M20 466H880M20 486H880', '#c9b48a', 3)}
    {b.L('M20 674H880', '#f6e2c4', 7)}
    {Board(b, 250, 332, 396, 118, '#2f7d3b', CREAM)}
    {b.T('D0 Football', 448, 398, 52, 'Knewave', CREAM, '#17130f', { w: 336 })}
    {b.T('NOIRS 2 – 0 JAUNES', 448, 432, 22, 'Bungee', YELLOW, undefined, { w: 320 })}
    {b.R(286, 450, 10, 60, '#7a5a3c')}{b.R(600, 450, 10, 60, '#7a5a3c')}
    <g stroke={b.c('#f6ead0')} strokeWidth={2} opacity={0.75}>
      {each(9, (i) => <path key={i} d={`M${668 + i * 20} 548V676`} />)}{each(7, (i) => <path key={i} d={`M664 ${556 + i * 19}H832`} />)}
    </g>
    {b.L('M662 682V544H834V682', '#ffffff', 10)}
    {b.Person(762, { shirt: '#e5532d', legs: '#17130f', pose: 'wave', k: 0.92, y: 690 })}
    {b.Person(436, { shirt: '#17130f', legs: '#ffffff', pose: 'kick', k: 1.08, y: 704 })}
    {b.Person(300, { shirt: YELLOW, legs: '#1c7a45', pose: 'kick', k: 1, y: 692 })}
    {b.Person(176, { shirt: '#17130f', legs: '#ffffff', k: 0.96, y: 686 })}
    {b.Person(574, { shirt: YELLOW, legs: '#1c7a45', k: 0.94, y: 672, flip: true })}
    {b.C(548, 640, 13, '#ffffff')}{b.P([[543, 634], [553, 634], [556, 642], [548, 648], [540, 642]], INK, 0.4)}
  </g>
)

const fcm: Scene = (b) => (
  <g>
    {Wall(b, 50, 330, 540, '#e4f1e7', '#5fae9c', 110)}
    {b.R(34, 312, 572, 24, '#123b3a')}
    {b.R(276, 206, 92, 108, '#ffffff')}{b.R(310, 220, 24, 80, '#d0303a')}{b.R(282, 248, 80, 24, '#d0303a')}
    {b.T('First Choice', 320, 402, 56, 'Bowlby One', '#123b3a', '#a9d6c8', { w: 440 })}
    {b.T('MEDICAL', 320, 444, 32, 'Bungee', '#d0303a', undefined, { w: 220 })}
    {b.Win(88, 484, 104, 84, '#123b3a', '#8fc3c0')}{b.Win(448, 484, 104, 84, '#123b3a', '#8fc3c0')}
    {b.R(244, 480, 152, F - 480, '#123b3a')}{b.Raw(254, 490, 62, F - 490, b.pane('#9fd0cc', '#fff0c0'))}{b.Raw(324, 490, 62, F - 490, b.pane('#8fc3c0', '#ffe6a6'))}
    {b.R(88, 650, 124, 10, '#8a5a34')}{b.R(98, 660, 9, 34, '#5b3a26')}{b.R(194, 660, 9, 34, '#5b3a26')}
    {b.Person(136, { shirt: '#c9582c', legs: '#34495e', pose: 'sit', y: F + 8 })}
    {b.Person(420, { shirt: '#ffffff', legs: '#ffffff', hair: 'bun', pose: 'wave' })}
    {b.Banana(610, 0.95)}
  </g>
)

const djaboo: Scene = (b) => (
  <g>
    {Wall(b, 60, 226, 440, '#5a4fc4', '#312d89', 110)}
    {b.R(46, 212, 468, 18, '#312d89')}{b.R(46, 448, 468, 14, '#312d89')}
    {b.Win(96, 254, 78, 70, CREAM)}{b.Win(240, 254, 78, 70, CREAM)}{b.Win(384, 254, 78, 70, CREAM)}
    {Board(b, 84, 350, 392, 92, CREAM, '#17130f')}
    {b.T('DJABOO', 280, 422, 72, 'Ranchers', '#4a3fb5', YELLOW, { w: 300 })}
    {b.Win(104, 496, 120, 90, YELLOW)}
    {b.T('Devis', 164, 620, 26, 'Knewave', CREAM)}{b.T('Factures', 164, 650, 26, 'Knewave', CREAM)}
    {b.R(290, 484, 132, F - 484, YELLOW)}{b.Raw(300, 494, 112, F - 494, b.pane('#28245e', '#ffcf86'))}
    {b.R(322, 610, 82, 12, '#8a5a34')}
    {b.Person(356, { shirt: CREAM, legs: '#17130f', y: F - 2 })}
    {b.R(312, 612, 98, 10, '#8a5a34')}{b.R(330, 584, 38, 28, '#22252b')}
    {b.L(`M540 ${F}L540 300`, '#8b8a84', 7)}{b.R(512, 262, 56, 62, '#4a3fb5')}{b.T('i', 540, 308, 42, 'Bowlby One', CREAM)}
    {b.Person(528, { shirt: '#c3262a', legs: '#2b3346', flip: true })}
    {b.Lamp(280, 474)}
  </g>
)

const kaplace: Scene = (b) => (
  <g>
    {Wall(b, 60, 150, 470, '#d87345', '#8f3a1b', 100)}
    {b.R(48, 136, 494, 18, '#8f3a1b')}
    {b.L('M420 136V58M396 84H444M404 104H436', '#5d5b57', 5)}{b.C(420, 56, 6, '#e5342d')}
    {b.R(110, 92, 90, 46, '#3e5a6b')}{b.R(120, 80, 70, 14, '#3e5a6b')}
    {[0, 1, 2].map((r) => each(5, (i) => (
      <g key={`${r}${i}`}>
        {b.R(84 + i * 88, 176 + r * 84, 68, 56, CREAM)}
        {b.Raw(90 + i * 88, 182 + r * 84, 56, 44, (i * 3 + r * 5) % 7 === 0 ? b.c('#2c4a5c') : b.pane(r % 2 ? '#36586b' : '#2c4a5c', i % 2 ? '#ffd27a' : '#ffba5c'))}
        {(i + r) % 3 !== 1 && <path d={`M${106 + i * 88} ${226 + r * 84}q0 -22 12 -22q12 0 12 22ZM${111 + i * 88} ${198 + r * 84}a7 8 0 1 0 14 0a7 8 0 1 0 -14 0Z`} fill={b.c('#1a120e')} opacity={0.72} />}
      </g>
    )))}
    {Board(b, 84, 432, 422, 66, '#8f3a1b', CREAM)}
    {b.T('KAPLACE', 295, 482, 46, 'Bungee', CREAM, '#17130f', { w: 300 })}
    {b.R(236, 520, 124, F - 520, CREAM)}{b.Raw(246, 530, 50, F - 530, b.pane('#36586b', '#ffcf86'))}{b.Raw(302, 530, 50, F - 530, b.pane('#36586b', '#ffcf86'))}
    {Board(b, 388, 524, 126, 60, LAGOON, CREAM)}{b.T('Hola !', 451, 564, 31, 'Knewave', CREAM)}
    {b.Win(98, 534, 92, 56, CREAM)}
    {b.Person(402, { shirt: '#e8b04a', legs: '#34495e' })}{b.Person(458, { shirt: '#ffffff', legs: LAGOON, dress: true, hair: 'braids', flip: true, pose: 'wave' })}
    {b.Palm(580, 330, 24)}
    {b.Lamp(298, 512)}
  </g>
)

const dockside: Scene = (b) => {
  const Box = (x: number, y: number, w: number, h: number, col: string) => (
    <g>{b.R(x, y, w, h, col)}{each(Math.floor(w / 22), (i) => <g key={i}>{b.R(x + 9 + i * 22, y + 10, 7, h - 20, mix(col, '#000000', 0.2), 0.6)}</g>)}{b.R(x, y, w, 9, mix(col, '#000000', 0.32))}{b.R(x, y + h - 9, w, 9, mix(col, '#000000', 0.32))}</g>
  )
  return (
    <g>
      {Box(60, 410, 300, 138, '#c9582c')}{Box(40, 550, 260, 140, '#12877f')}
      {b.R(330, 440, 360, F - 440, '#2b4a78')}{b.Tin(330, 388, 360, 56, '#8b9096')}
      {b.Raw(356, 494, 308, F - 494, b.pane('#101b2d', '#5b4526'))}
      {[376, 456].map((x, k) => (
        <g key={k}>{b.R(x, 520, 66, 162, '#3a4048')}{each(7, (i) => <g key={i}>{b.R(x + 6, 528 + i * 21, 54, 15, '#1b1f24')}<circle cx={x + 14} cy={535.5 + i * 21} r={3} fill={(i + k) % 3 ? '#59e08a' : '#ffb13b'} className={(i + k) % 2 ? 'blink' : undefined} /><path d={`M${x + 24} ${535.5 + i * 21}h28`} stroke="#5f6b78" strokeWidth={3} /></g>)}</g>
      ))}
      {Board(b, 80, 316, 300, 88, CREAM, '#2b4a78')}
      {b.T('Dockside', 230, 380, 58, 'Knewave', '#2b4a78', YELLOW, { w: 244 })}
      {b.T('GARAGE', 510, 476, 28, 'Bungee', CREAM)}
      {[0, 1, 2].map((i) => <g key={i}><ellipse cx={630} cy={676 - i * 24} rx={40} ry={14} fill={b.c('#17130f')} /><ellipse cx={630} cy={672 - i * 24} rx={19} ry={6} fill={b.c('#4c4a46')} /></g>)}
      {b.Person(556, { shirt: '#2b6cb0', legs: '#2b6cb0', hat: '#f7b500' })}{b.L('M572 640L596 616', '#c9ccc8', 7)}
      {b.Person(322, { shirt: '#e8b04a', legs: '#2b3346', flip: true })}
      {b.Lamp(510, 500, 130)}
    </g>
  )
}

const fahrlund: Scene = (b) => {
  const cols = ['#c3262a', '#e9e5da', '#1f6f8b']
  return (
    <g>
      {b.Palm(840, 370, -20)}
      {b.R(40, 420, 214, F - 420, '#31506b')}{b.R(26, 404, 242, 20, '#e5532d')}{b.Win(66, 520, 110, 90, CREAM, '#7ea3b5')}{b.R(194, 510, 46, F - 510, CREAM)}{b.Dust(40, 214)}
      {b.R(330, 296, 10, F - 296, '#8b8a84')}{b.R(700, 296, 10, F - 296, '#8b8a84')}
      {Board(b, 296, 236, 450, 118, '#e9e5da', '#e5532d')}
      {b.T('Fahrlund', 521, 318, 66, 'Rammetto One', '#31506b', undefined, { w: 380 })}
      {b.L('M254 420Q400 480 560 400Q700 470 840 380', '#d9d3c2', 3)}
      {each(20, (i) => { const x = 268 + i * 29, k = (x - 254) / 586; const y = 424 + Math.sin(k * Math.PI * 2 + 0.3) * 18 + Math.sin(k * Math.PI) * 14; return <path key={i} d={`M${x} ${y}h20l-10 24Z`} fill={b.c(['#c3262a', YELLOW, LAGOON, CREAM][i % 4])} /> })}
      {cols.map((col, i) => (
        <g key={i} transform={`translate(${66 + i * 272} ${F + 8 - (i % 2) * 5}) scale(.76)`}>
          <Saloon c={b.c} color={col} />
          <g transform="translate(196 -104) rotate(-6)"><rect x={-34} y={-14} width={68} height={27} fill={b.c(YELLOW)} /><text x={0} y={7} textAnchor="middle" fontFamily="'Bungee'" fontSize={18} fill={b.c(INK)}>48 h</text></g>
        </g>
      ))}
      {b.Lamp(341, 400, 110)}{b.Lamp(706, 420, 110)}
    </g>
  )
}

const jeux: Scene = (b) => (
  <g>
    {Wall(b, 50, 280, 540, '#5a2478', '#2a0f3b', 100)}
    <rect x={62} y={292} width={516} height={150} rx={16} fill="none" stroke="#ff5fa2" strokeWidth={14} opacity={0.22} />
    <rect x={62} y={292} width={516} height={150} rx={16} fill="none" stroke="#ff8fc0" strokeWidth={5} />
    <text x={320} y={360} textAnchor="middle" fontFamily="'Bungee'" fontSize={62} stroke="#ff5fa2" strokeWidth={12} opacity={0.28} fill="none" textLength={400} lengthAdjust="spacingAndGlyphs">SALLE DE</text>
    {b.T('SALLE DE', 320, 360, 62, 'Bungee', '#ffe1ef', undefined, { glow: true, w: 400 })}
    <text x={320} y={428} textAnchor="middle" fontFamily="'Bungee'" fontSize={74} stroke="#31d3c5" strokeWidth={12} opacity={0.28} fill="none" textLength={300} lengthAdjust="spacingAndGlyphs">JEUX</text>
    {b.T('JEUX', 320, 428, 74, 'Bungee', '#c8fff8', undefined, { glow: true, w: 300 })}
    {each(18, (i) => <circle key={i} cx={74 + i * 29} cy={462} r={6} fill={i % 2 ? '#ffd27a' : '#ff8f5a'} className={i % 2 ? 'blink' : 'blink late'} />)}
    <g transform="translate(152 574)">
      <circle r={74} fill="#ffd27a" opacity={0.2} /><circle r={64} fill={b.c('#e8b04a')} />
      <g className="roulette">{each(16, (i) => { const a = (i / 16) * Math.PI * 2, e = ((i + 1) / 16) * Math.PI * 2; return <path key={i} d={`M0 0L${Math.cos(a) * 56} ${Math.sin(a) * 56}A56 56 0 0 1 ${Math.cos(e) * 56} ${Math.sin(e) * 56}Z`} fill={i === 0 ? '#2f9e5b' : i % 2 ? '#c3262a' : '#1a1210'} /> })}</g>
      <circle r={22} fill={b.c('#e8b04a')} /><circle cx={34} cy={-32} r={6} fill="#ffffff" />
    </g>
    {b.R(256, 486, 128, F - 486, '#ff5fa2')}{b.Raw(268, 498, 104, F - 498, '#ffb56b')}
    {b.Person(320, { shirt: '#17130f', legs: '#17130f', y: F })}
    {b.R(420, 504, 134, 130, '#17130f')}
    {each(20, (i) => <rect key={i} x={430 + (i % 5) * 24} y={514 + Math.floor(i / 5) * 29} width={19} height={23} fill={[3, 8, 11, 17].includes(i) ? '#f7b500' : '#6b3c9a'} />)}
    {b.Person(420, { shirt: '#31d3c5', legs: '#2b3346' })}
  </g>
)

const stade: Scene = (b) => {
  const seats = ['#1c7a45', '#c3262a', '#f7c600', '#fff3d6', '#2b6cb0']
  const Mast = (x: number, y: number) => (
    <g>
      <path d={`M${x} ${y + 30}L${x - 260} 560L${x + 260} 560Z`} fill="#fff2c4" opacity={0.055} />
      {b.L(`M${x - 13} ${F}L${x - 5} ${y}M${x + 13} ${F}L${x + 5} ${y}`, '#7d8894', 5)}
      {each(9, (i) => <g key={i}>{b.L(`M${x - 11} ${F - 30 - i * 58}L${x + 9} ${F - 60 - i * 58}`, '#7d8894', 2.5)}</g>)}
      {b.R(x - 58, y - 44, 116, 64, '#39424d')}
      {each(10, (i) => <circle key={i} cx={x - 44 + (i % 5) * 22} cy={y - 28 + Math.floor(i / 5) * 32} r={9.5} fill="#fffbe6" />)}
      <circle cx={x} cy={y - 12} r={110} fill="#fff2c4" opacity={0.13} />
    </g>
  )
  return (
    <g>
      {Mast(120, 150)}{Mast(1000, 150)}
      {b.P([[20, 402], [150, 330], [970, 330], [1100, 402], [1100, 440], [20, 440]], '#cfd6d4')}
      {b.P([[60, 430], [1060, 430], [1030, 566], [90, 566]], '#16503a')}
      {each(330, (i) => { const row = i % 6, col = Math.floor(i / 6); return <circle key={i} cx={(92 + row * 5 + col * (17 - row * 0.18) + (b.rnd() - 0.5) * 7).toFixed(1)} cy={(444 + row * 20 + (b.rnd() - 0.5) * 6).toFixed(1)} r={6} fill={mix(seats[Math.floor(b.rnd() * 5)], '#0f1440', 0.22 + b.rnd() * 0.3)} /> })}
      {b.R(40, 560, 1040, 130, '#0e5a3a')}{b.R(40, 552, 1040, 12, '#083524')}
      {each(13, (i) => <path key={i} d={`M${64 + i * 80} 690V612a26 26 0 0 1 52 0V690Z`} fill={i % 3 === 1 ? '#ffcf86' : b.c('#072a1d')} />)}
      <rect x={300} y={348} width={520} height={92} fill="#0a0f1d" /><rect x={300} y={348} width={520} height={92} fill="none" stroke="#6d7884" strokeWidth={6} />
      {b.T('LE STADE', 560, 418, 70, 'Bowlby One', '#ffd34d', undefined, { glow: true, w: 420 })}
      {Board(b, 408, 572, 304, 118, YELLOW, INK)}
      {b.T('GUICHET', 560, 612, 30, 'Bungee', INK)}
      {b.Raw(436, 626, 248, 44, '#ffe3a3')}
      {[480, 560, 640].map((x, i) => <path key={i} d={`M${x - 15} 670q0 -20 15 -20q15 0 15 20ZM${x - 8} 642a8 9 0 1 0 16 0a8 9 0 1 0 -16 0Z`} fill="#2a1710" />)}
      {b.Person(370, { shirt: '#1c7a45', legs: '#c3262a', pose: 'wave' })}{b.Person(310, { shirt: '#f7c600', legs: '#1c7a45', hair: 'braids' })}
      {b.Person(770, { shirt: '#c3262a', legs: '#2b3346', flip: true, pose: 'wave' })}{b.Person(824, { shirt: '#1c7a45', legs: '#17130f', flip: true, k: 0.78 })}{b.Person(880, { shirt: '#fff3d6', legs: '#1c7a45', dress: true, hair: 'bun', flip: true })}
    </g>
  )
}

export const shops: Record<string, { w: number; draw: Scene }> = {
  flashget: { w: 690, draw: flashget }, serena: { w: 690, draw: serena }, maisha: { w: 640, draw: maisha },
  gaetan: { w: 660, draw: gaetan }, paiements: { w: 540, draw: paiements }, mboa: { w: 880, draw: mboa },
  d0: { w: 920, draw: d0 }, fcm: { w: 660, draw: fcm }, djaboo: { w: 590, draw: djaboo }, kaplace: { w: 640, draw: kaplace },
  dockside: { w: 720, draw: dockside }, fahrlund: { w: 900, draw: fahrlund }, jeux: { w: 640, draw: jeux }, stade: { w: 1120, draw: stade },
}

/** The painted wall at the start of the street. */
export const heroWide: Scene = (b) => (
  <g>
    {b.Mango(1290, 400, 1.15)}
    {Wall(b, 60, 176, 1110, '#19968c', '#0d5f5a', 86)}
    {b.R(44, 160, 1142, 20, '#0d5f5a')}
    {b.R(180, 118, 120, 44, '#3e5a6b')}{b.R(196, 104, 88, 16, '#3e5a6b')}
    {b.L('M930 160V84M904 104H956M912 122H948', '#5d5b57', 5)}
    {b.T('JOËL', 615, 372, 206, 'Bowlby One', YELLOW, '#17130f', { w: 560 })}
    {b.T('KAMO', 615, 556, 206, 'Bowlby One', CREAM, '#b8492b', { w: 760 })}
    {b.Win(98, 232, 80, 96, CREAM)}{b.Win(1052, 232, 80, 96, CREAM)}{b.Win(98, 420, 80, 96, CREAM)}{b.Win(1052, 420, 80, 96, CREAM)}
    {b.R(60, 616, 1110, 2, '#0a4a46')}
    {b.T("DÉFENSE D'AFFICHER, SAUF ICI", 410, 662, 32, 'Bungee', CREAM, undefined, { w: 610 })}
    {b.Person(770, { shirt: '#c9582c', legs: '#34495e', pose: 'wave' })}
    {b.Person(832, { shirt: YELLOW, legs: '#c3262a', dress: true, hair: 'bun' })}
  </g>
)
export const heroTall: Scene = (b) => (
  <g>
    {Wall(b, 24, 236, 580, '#19968c', '#0d5f5a', 74)}
    {b.R(10, 220, 608, 20, '#0d5f5a')}
    {b.T('JOËL', 314, 404, 170, 'Bowlby One', YELLOW, '#17130f', { w: 450 })}
    {b.T('KAMO', 314, 574, 170, 'Bowlby One', CREAM, '#b8492b', { w: 530 })}
    {b.T("DÉFENSE D'AFFICHER, SAUF ICI", 314, 664, 26, 'Bungee', CREAM, undefined, { w: 500 })}
    {b.Mango(760, 350, 1)}
  </g>
)

/** Small scenes between two shops. */
export const fillers: Scene[] = [
  (b) => <g>{b.Banana(60, 1)}{b.Banana(120, 0.8)}</g>,
  (b) => <g>{b.Palm(90, 340, 18)}</g>,
  (b) => <g>{b.R(30, 602, 128, 12, '#8a5a34')}{b.R(40, 614, 9, 78, '#5b3a26')}{b.R(140, 614, 9, 78, '#5b3a26')}{[0, 1, 2, 3, 4].map((i) => <g key={i}>{b.C(46 + i * 24, 592, 11, '#d98a1f')}</g>)}{[0, 1, 2].map((i) => <g key={i}>{b.C(58 + i * 26, 575, 11, '#e5a03a')}</g>)}{b.Person(112, { shirt: '#4a3fb5', legs: '#4a3fb5', dress: true, hair: 'bun', y: 694 })}{b.R(30, 602, 128, 12, '#8a5a34')}</g>,
  (b) => <g>{b.Mango(90, 330, 0.8)}</g>,
]
