const ink = '#17151a'
const white = '#fffef8'
const lemon = '#ffdb34'
const pink = '#ff8cbb'
const sky = '#83d6ff'

export function Flower() {
  return <svg aria-hidden="true" viewBox="-28 -28 56 56" width="48" height="48" fill={lemon} stroke={ink} strokeWidth="2.7">
    <path d="M-8-17C-8-29 8-29 8-17C17-25 27-14 18-6C30-6 28 10 17 9C24 20 10 27 5 17C2 30-13 26-11 15C-21 23-29 8-18 4C-31 0-24-16-14-10Q-20-23-8-17Z" />
    <g transform="rotate(-12)" fill={ink} stroke="none">
      <ellipse cx="-5" cy="-3.5" rx="2.1" ry="4.4" />
      <ellipse cx="5" cy="-3.5" rx="2.1" ry="4.4" />
      <path d="M-9 4Q0 16 9 3" stroke={ink} fill="none" strokeLinecap="round" />
    </g>
  </svg>
}

function Spark({ x, y, size = 1, color = lemon }: { x: number; y: number; size?: number; color?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${size})`} fill={color} strokeWidth="3.2"
    d="M0-17Q2-3 14 0Q2 3 0 17Q-3 3-14 0Q-2-3 0-17Z" />
}

function Shoe({ at, color = white }: { at: string; color?: string }) {
  return <g transform={at} strokeWidth="3.4">
    <path d="M-7-10q-7-6-3-9q8-4 18-1q7 2 1 9" fill={white} />
    <path fill={color} d="M-13 10q-3-10 3-21q1-4 6-2q6 3 12-1l8 6C31-13 39-1 36 9Q22 16-13 10Z" />
    <path fill={white} d="M-14 6q24 3 51-2q3 5-2 8q-23 4-48 1q-4-1-1-7Z" />
    <path d="M9-12l-4 5m11-2-4 5" fill="none" strokeWidth="2.8" />
  </g>
}

function Glove({ at }: { at: string }) {
  return <g transform={at} fill={white} strokeWidth="3.5">
    <path d="M-10 0C-13-6-25-10-21-16Q-18-21-10-13C-20-30-12-37-5-23C-6-43 6-40 5-22C11-35 20-29 12-13Q20-17 18-9Q17-3 9 1Z" />
    <path d="M-10-2q-8 1-4 7q10 5 24 1q7-4 0-9Q2 0-10-2Z" />
    <path d="M-9-13q7 2 8 7" fill="none" strokeWidth="2.5" />
  </g>
}

function Smile({ at, wink = false }: { at: string; wink?: boolean }) {
  return <g transform={at}>
    <g stroke="none">
      <ellipse cx="-16" cy="-8" rx="5.5" ry="12" fill={ink} />
      {wink ? <path d="m24-13-14 6 14 4" fill="none" stroke={ink} strokeWidth="5" />
        : <ellipse cx="16" cy="-8" rx="5.5" ry="12" fill={ink} />}
      <ellipse cx="-31" cy="6" rx="8" ry="4.5" fill="#ff6862" />
      <ellipse cx="31" cy="6" rx="8" ry="4.5" fill="#ff6862" />
    </g>
    <path d="M-19 7Q-3 12 19 5C14 33-12 36-19 7Z" fill={ink} />
    <path d="M-9 22q5-10 18-2q-8 9-18 2" stroke="none" fill="#ff777a" />
  </g>
}

export function Parade() {
  return <svg className="parade" viewBox="0 0 560 245" aria-hidden="true" fill="none" stroke={ink}
    strokeWidth="4.4" strokeLinejoin="round" strokeLinecap="round">
    <g stroke="none" fill={ink}>
      <ellipse cx="141" cy="216" rx="61" ry="5" />
      <ellipse cx="293" cy="226" rx="76" ry="5" />
      <ellipse cx="442" cy="214" rx="55" ry="4" />
    </g>
    <Spark x={65} y={52} size={1.15} />
    <Spark x={479} y={42} color={pink} />
    <Spark x={529} y={174} size={.8} />
    <Spark x={150} y={20} size={.69} color={white} />
    <Spark x={24} y={166} size={.68} color={sky} />
    <path strokeWidth="4" d="M101 45l-11-16M115 38l-2-16M370 41l10-18M382 50l19-10M511 71l10-9M518 84l17-4M47 94l-18-6M43 106l-31-3" />

    <g className="friend">
      <path strokeWidth="9" d="M120 154Q111 189 80 174M145 154q-3 20 16 42M92 125q-30 28-46 4M176 125q16 31 41 2" />
      <Shoe at="translate(77 177) rotate(64) scale(-.8 .8)" />
      <Shoe at="translate(160 197) rotate(-9) scale(.85)" />
      <Glove at="translate(44 129) rotate(-39) scale(.77)" />
      <path fill={pink} d="M141 169C118 159 52 121 71 82C83 56 111 61 126 79C138 41 185 46 193 79C202 119 163 157 150 168Q146 172 141 169Z" />
      <Smile at="translate(136 110) rotate(-12) scale(.82)" wink />
      <path d="M82 90q1-14 14-14" stroke={white} strokeWidth="6" />
    </g>

    <g className="friend">
      <path strokeWidth="9" d="M408 148q-14 13-9 42M451 147q-1 20 27 23M388 129q-22 12-40-5M485 128q23 6 29-11" />
      <Shoe at="translate(400 196) scale(.85)" />
      <Shoe at="translate(479 173) rotate(-50) scale(.84)" color="#ff9670" />
      <Glove at="translate(514 117) rotate(20) scale(.8)" />
      <path fill={sky} d="M378 151C348 148 342 101 374 94Q378 62 410 70C430 31 473 57 470 86C516 87 514 143 485 149C467 166 452 152 443 155Q423 168 407 155Q389 162 378 151Z" />
      <g transform="translate(428 117) rotate(7)">
        <g fill={ink} stroke="none">
          <ellipse cx="-16" cy="-6" rx="4.5" ry="9" /><ellipse cx="14" cy="-6" rx="4.5" ry="9" />
        </g>
        <path d="M-21 5q15 21 41-1" strokeWidth="4" />
        <path fill={pink} strokeWidth="3" d="M1 13q4 17 14 11q6-5 1-16Z" />
      </g>
      <path d="M427 71q7-7 17-3" stroke={white} strokeWidth="6" />
    </g>

    <g className="friend">
      <path d="M258 158q2 23-27 40m70-40q-2 36 36 25M225 107q-27-18-34-53M330 109q47 6 14 37" strokeWidth="11" />
      <Shoe at="translate(239 202) rotate(14) scale(-1.1 1.1)" color="#ff6657" />
      <Shoe at="translate(340 186) rotate(-58) scale(1.09)" color="#ff6657" />
      <Glove at="translate(191 54) rotate(-20) scale(1.06)" />
      <Glove at="translate(344 146) rotate(114) scale(.88)" />
      <path fill={lemon} d="M260 29Q275-2 291 29L314 67L354 72Q384 76 362 100L331 128L337 167Q341 198 315 185L278 164L236 184Q210 196 216 164L224 123L194 93Q172 69 202 67L245 63Z" />
      <Smile at="translate(277 109) rotate(5) scale(1.07)" />
      <path d="M261 57l10-20" stroke={white} strokeWidth="7" />
    </g>
  </svg>
}

export function LoveLetter() {
  return <svg className="love-letter" aria-hidden="true" viewBox="0 0 410 342" stroke={ink} fill="none"
    strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="198" cy="310" rx="118" ry="9" fill={ink}/>
    <Spark x={34} y={103} size={1.35}/>
    <Spark x={350} y={216} size={1.2} color={pink}/>
    <Spark x={320} y={42} size={.85} color={white}/>
    <Spark x={78} y={250} color={white}/>
    <g transform="rotate(-9 190 173)">
      <path d="M167 222q10 48-32 28m95-26q-6 36 14 56M99 169q-42 2-47-30M307 155q39 27 57-37" strokeWidth="10"/>
      <Shoe at="translate(131 254) rotate(45) scale(-1.12 1.12)" color="#ff725f" />
      <Shoe at="translate(244 279) rotate(7) scale(1.15)" color="#ff725f"/>
      <Glove at="translate(51 139) rotate(-24) scale(1.1)"/>
      <Glove at="translate(362 118) rotate(13) scale(1.12)"/>
      <path fill={lemon} d="M90 110 188 44q12-9 25 0l93 66v101H90Z"/>
      <path fill={white} d="M111 154V71q0-8 10-8h155q11 0 11 11v93Z"/>
      <path fill={pink} d="M198 140Q131 99 163 81Q182 71 199 93Q220 66 236 85Q259 110 198 140Z"/>
      <path d="M168 93q1-6 9-6" stroke={white} strokeWidth="5"/>
      <path fill={lemon} d="M90 110q10 8 87 47h45q75-39 84-47l2 104q0 14-14 14H103q-15 0-15-14Z"/>
      <path d="M89 218l70-55m148 55-66-56" />
      <Smile at="translate(201 185) scale(1.28)" wink/>
      <path d="M73 78 58 65M91 65l-4-19M308 73l13-15M342 91l-12 2" />
    </g>
  </svg>
}

export const stickers = [
  {name:'Sunny Daisy', tone:'sky', price:5},
  {name:'Sweet Scoop', tone:'pink', price:6},
  {name:'Berry Buddy', tone:'lemon', price:4},
  {name:'Planet Pop', tone:'mint', price:6},
  {name:'Zippy Bolt', tone:'lilac', price:4},
  {name:'Daydream', tone:'peach', price:5},
] as const

export function Sticker({index}:{index:number}) {
  return <svg className="sticker" aria-hidden="true" viewBox="0 0 140 140" stroke={ink} fill={white}
    strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
    {index===0 && <g transform="rotate(-13 70 70)">
      <path d="M55 27C54-2 88 0 86 29C108 1 138 29 109 50C141 44 145 83 114 85C147 109 112 134 93 108C101 139 61 148 59 114C46 145 11 122 35 96C4 110-6 71 25 68C-4 56 13 20 39 42Q26 15 55 27Z"/>
      <circle cx="70" cy="70" r="35" fill={lemon}/>
      <Smile at="translate(70 69) scale(.78)"/>
    </g>}
    {index===1 && <g transform="rotate(11 70 70)">
      <path d="M36 65L65 129Q69 138 75 128L103 65Z" fill="#fbbb61"/>
      <path d="M53 72l28 34M72 70l17 19m-37 13 31-32m-20 45 28-30" fill="none" strokeWidth="2"/>
      <path d="M27 57C17 12 112-10 113 56C130 76 109 88 93 77Q83 90 67 77Q52 89 44 76C19 89 11 64 27 57Z" fill={sky}/>
      <path d="M35 35q-4-24 30-23Q97 2 104 34Q96 45 89 33Q84 52 73 34Q62 25 56 35Q41 45 35 35Z" fill={white}/>
      <circle cx="65" cy="15" r="11" fill="#ff6862"/><Smile at="translate(68 57) scale(.6)" wink/>
    </g>}
    {index===2 && <g transform="rotate(14 70 70)">
      <path d="M24 45Q42 23 70 33C118 20 142 60 105 103Q75 148 47 119Q-3 71 24 45Z" fill="#ff7067"/>
      <path d="M62 28Q23 1 30 27L46 39Q18 53 65 46Q74 64 83 43Q116 53 99 31Q125 6 80 25Q72-8 62 28Z" fill="#74dc88"/>
      <path d="M35 54l-2 5m69-6 2 5M41 94l3 4m50 0 3-5m-40 17 3 5m20-6-1 4" stroke={lemon} strokeWidth="5" fill="none"/>
      <Smile at="translate(69 76) scale(.78)" />
    </g>}
    {index===3 && <g transform="rotate(-25 70 70)">
      <circle cx="70" cy="69" r="47" fill="#c6a0ff"/>
      <path d="M25 58C-65 104 198 97 115 56L117 67C145 81-12 81 23 66Z" fill={lemon}/>
      <Smile at="translate(70 51) scale(.72)" wink/>
      <path d="M45 94q8 10 22 11" fill="none" stroke={white} strokeWidth="5" />
    </g>}
    {index===4 && <g transform="rotate(8 70 70)">
      <path d="M84 9Q91 3 90 15L82 54L116 51Q126 52 117 63L49 131Q40 136 44 124L56 84H22Q14 84 21 75Z" fill={lemon}/>
      <Smile at="translate(68 70) scale(.65)"/>
      <path d="M26 37 19 30M41 29 39 17m65 85 12 4m-24 6 7 12" fill="none"/>
    </g>}
    {index===5 && <g transform="rotate(-7 70 70)">
      <path d="M24 92C2 93 0 53 28 53C32 24 53 30 60 33C81 5 111 31 109 53C145 52 134 98 112 95Q100 111 76 97Q52 113 40 94Z" fill={sky}/>
      <Smile at="translate(69 65) scale(.88)" wink/>
      <path d="M34 107l-7 10m40-5-7 11m36-15-6 10" strokeWidth="7"/>
    </g>}
  </svg>
}
