import { useId } from "react"
import { byId } from "@/lib/rewards"
type Worn = Record<string, string>
const ink = "#4b2032",
  milk = "#fff2cd"

function Hat({ id }: { id: string }) {
  const color = byId(id)?.tint ?? "#eb3752"
  if (!id) return null
  if (id === "sprout")
    return (
      <g stroke="#214a35">
        <path d="M150 57Q155 34 148 26" fill="none" />
        <path fill="#5bce61" d="M151 38Q123 45 116 15Q143 8 151 38Z" />
        <path fill="#9aea63" d="M151 39Q150 9 183 9Q181 37 151 39Z" />
      </g>
    )
  if (id === "crown")
    return (
      <g>
        <path fill="#ffbf19" d="M93 75L79 21L121 46L150 9L179 46L221 21L207 75Q150 56 93 75Z" />
        <path d="M100 60L93 39M123 52L149 20" stroke="#fff6a5" />
        {[79, 150, 221].map((x) => (
          <circle key={x} fill="#ffe170" cx={x} cy={x === 150 ? 10 : 21} r="6" />
        ))}
        <path d="M150 35l12 13-12 15-12-15Z" fill="#21dcc6" />
      </g>
    )
  if (id === "grad")
    return (
      <g fill={color}>
        <rect x="94" y="39" width="112" height="38" rx="12" />
        <path d="M43 35L150 5L257 35L150 64Z" />
        <path d="M150 32L238 39V85" fill="none" stroke="#ffcb43" />
        <path d="M230 99L237 77L246 99Z" fill="#ffcb43" />
      </g>
    )
  if (id === "chef")
    return (
      <path
        fill={milk}
        d="M95 79L85 56C47 50 66 1 112 21Q150-11 188 21C234 1 253 50 215 56L205 79Q150 63 95 79Z"
      />
    )
  if (id === "wizard")
    return (
      <g fill={color}>
        <path d="M58 76Q105 26 154 8Q185 1 209 29L167 25L228 76Z" />
        <path d="M38 85Q154 28 262 85Q252 99 210 87Q145 68 95 87Q40 99 38 85Z" />
        <path fill="#ffd85d" stroke="none" d="M141 24l6 11 11 3-11 5-5 10-6-11-11-4 12-4Z" />
      </g>
    )
  if (id === "beret" || id === "peachhat")
    return (
      <g transform="rotate(-9 150 60)">
        <path d="M140 32l13-21" strokeWidth="11" />
        <path fill={color} d="M80 74C-10 28 196-5 229 36Q257 66 209 80Q150 61 80 74Z" />
        <path d="M75 72Q135 54 215 77" strokeWidth="10" />
        <path stroke="white" opacity=".56" d="M76 45l23-9" />
      </g>
    )
  const berry = id === "berry",
    melon = id === "melonhat",
    panda = id === "panda",
    bucket = id === "frog" || id === "rain"
  return (
    <g>
      {panda && [97, 203].map((x) => <circle key={x} cx={x} cy="29" r="19" fill={ink} />)}
      <path d="M62 81Q69 17 150 17Q231 17 238 81Q150 54 62 81Z" fill={color} />
      <path d="M73 71Q91 25 147 25" fill="none" stroke="white" opacity=".28" strokeWidth="8" />
      {berry && (
        <>
          <path
            d="M149 37Q131 49 111 35L132 23L125 14L145 18L153 5L159 17L180 11L172 23L191 31Q174 46 159 34L153 48Z"
            fill="#58c34c"
            strokeWidth="3.5"
          />
          {[87, 111, 134, 164, 191, 212].map((x, i) => (
            <ellipse key={x} cx={x} cy={i % 2 ? 54 : 59} rx="3" ry="5" fill="#ffe997" stroke="none" />
          ))}
        </>
      )}
      {melon &&
        [95, 120, 150, 180, 205].map((x) => (
          <path key={x} d={"M150 20Q" + x + " 26 " + x + " 69"} stroke="#1e8050" fill="none" />
        ))}
      {id === "beanie" && <circle fill="white" cx="150" cy="18" r="14" />}
      {(id === "frog" || panda) &&
        [115, 185].map((x) => (
          <g key={x}>
            <circle cx={x} cy={panda ? 45 : 28} r="16" fill={panda ? ink : milk} />
            <circle cx={x} cy={panda ? 45 : 28} r="6" fill={panda ? milk : ink} />
          </g>
        ))}
      {id === "captain" && <circle fill="#f7bb21" cx="150" cy="44" r="14" />}
      <path
        d={
          bucket
            ? "M63 68Q150 46 237 68L257 92Q151 72 43 92Z"
            : id === "ball"
              ? "M66 72Q163 47 233 76Q233 90 58 91Q28 86 66 72Z"
              : "M62 72Q150 51 238 72Q250 76 238 91Q150 69 62 91Q50 80 62 72Z"
        }
        fill={berry ? "#ff5f69" : id === "captain" ? ink : color}
      />
      <path d="M73 76Q115 67 152 67" fill="none" stroke="#fff" strokeWidth="3" opacity=".46" />
    </g>
  )
}
function Glasses({ id }: { id: string }) {
  if (!id) return null
  const color = byId(id)?.tint ?? "#392841"
  const visor = id === "ski" || id === "ice",
    shades = id === "shades" || id === "amber"
  return (
    <g stroke={color} strokeWidth="5.5" fill={shades || visor ? color : "none"}>
      <path d="M38 121L65 129M235 129L262 121M135 133Q150 126 165 133" fill="none" />
      {visor ? (
        <path d="M59 119Q61 103 77 103H223Q241 103 241 119L233 151Q230 165 212 165H181Q170 165 157 145Q150 137 143 145Q132 165 118 165H87Q70 165 67 151Z" />
      ) : (
        [100, 200].map((x) => (
          <g key={x} transform={"translate(" + x + " 133) scale(" + (x === 100 ? 1 : -1) + " 1)"}>
            {id === "heart" ? (
              <path d="M0-20C-33-53-65-3 0 35C65-3 33-53 0-20Z" />
            ) : id === "cat" ? (
              <path d="M-42-32Q14-35 34-13Q36 30 0 30Q-32 30-42-32Z" />
            ) : shades ? (
              <rect x="-35" y="-27" width="70" height="53" rx="17" />
            ) : (
              <circle r="33" />
            )}
          </g>
        ))
      )}
      {(visor || shades) && <path d="M82 139l21-22m-6 26 23-25m74 20 19-20" opacity=".7" stroke="#fff" />}
    </g>
  )
}

export function Tiger({ worn: w = {}, mini = false }: { worn?: Worn; mini?: boolean }) {
  const uid = useId().replaceAll(":", "")
  const fur = "url(#" + uid + "f)",
    cream = "url(#" + uid + "c)"
  const top = byId(w.top)?.tint,
    shoe = byId(w.feet)?.tint,
    tie = byId(w.tie)?.tint ?? "#f44764"
  const zip = ["varsity", "jacket", "suit", "space", "hood"].includes(w.top)
  const robe = w.top === "hanbok" || w.top === "robe"
  return (
    <svg
      className={mini ? "tiger-mini" : "tiger-art"}
      viewBox="0 0 300 362"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={uid + "f"} cx="42%" cy="27%" r="78%">
          <stop stopColor="#ffcb42" />
          <stop offset=".72" stopColor="#ff9f12" />
          <stop offset="1" stopColor="#ed7615" />
        </radialGradient>
        <linearGradient id={uid + "c"} x2="0" y2="1">
          <stop stopColor="#fff9e5" />
          <stop offset="1" stopColor="#ffd699" />
        </linearGradient>
      </defs>
      <ellipse cx="151" cy="343" rx="100" ry="12" fill="#3a1237" opacity=".19" />
      <g stroke={ink} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round">
        <path fill="none" strokeWidth="31" d="M195 302Q265 321 264 249Q263 223 283 232" />
        <path fill="none" stroke="#ff9614" strokeWidth="20" d="M195 302Q265 321 264 249Q263 223 283 232" />
        <path d="M245 307l-12-23m32 2-24-10m36-18-24-3" strokeWidth="11" />
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(300) scale(-1 1)" : ""}>
            <rect x="89" y="274" width="55" height="65" rx="21" fill={fur} />
            <path
              fill={shoe ?? cream}
              d="M89 309Q108 319 142 309L143 335Q142 346 129 346L82 345Q63 344 70 327Q74 318 89 315Z"
            />
            {shoe ? (
              <>
                <path stroke="white" d="M76 337h61M95 318l13 8m0-8 12 8" />
                {["boots", "pinkfeet"].includes(w.feet) && (
                  <rect x="84" y="294" width="62" height="21" fill={shoe} rx="6" />
                )}
              </>
            ) : (
              <path strokeWidth="3" d="M86 342v-8m12 8v-7" />
            )}
          </g>
        ))}
        <path fill={fur} d="M105 188Q63 214 56 173Q39 151 23 173Q8 204 41 231Q72 265 114 231Z" />
        <path fill={fur} d="M197 200Q239 211 239 264Q237 299 205 288L182 257Z" />
        <path strokeWidth="9" d="M236 250l-17 6M49 235l12-17" />
        <path fill={fur} d="M96 190Q71 228 79 278Q82 312 150 312Q218 312 221 278Q229 228 204 190Z" />
        <ellipse cx="150" cy="255" rx="47" ry="48" fill={cream} stroke="none" />
        {top && (
          <g>
            <path
              fill={top}
              d="M88 188L67 196L56 239L81 251L73 291Q141 316 226 291L219 249L242 244Q232 194 195 186Z"
            />
            <path fill="none" stroke="#000" opacity=".16" strokeWidth="9" d="M86 286Q142 304 213 286" />
            {zip ? (
              <>
                <path fill={milk} d="M118 207L150 249L183 207Z" />
                <path d="M150 246V302M88 275l24 6m77 0 24-6" />
              </>
            ) : robe ? (
              <>
                <path stroke={milk} strokeWidth="10" d="M112 208L156 252M187 212L121 280" />
                <path stroke="#ffbf41" strokeWidth="14" d="M82 268Q142 282 219 268" />
              </>
            ) : w.top === "stripe" || w.top === "sailor" ? (
              <path strokeWidth="11" stroke={milk} d="M85 249Q144 263 215 249M85 271Q144 285 215 271" />
            ) : (
              <text
                x="150"
                y="280"
                stroke="none"
                fill="#fff"
                fontFamily="Jua"
                textAnchor="middle"
                fontSize="34"
              >
                한
              </text>
            )}
          </g>
        )}
        {w.tie && (
          <g>
            <path fill={tie} d="M81 193Q150 226 219 193L210 225Q150 246 90 225Z" />
            {w.tie === "bow" ? (
              <path fill={tie} d="M149 222Q86 186 103 252Q118 258 150 235Q214 274 195 209Q183 199 149 222Z" />
            ) : (
              <path fill={tie} d="M149 222L161 264L142 275L129 233L105 260L91 244L125 218Z" />
            )}
            {w.tie !== "bow" && (
              <path
                d="M108 236l9 9m22 7 14-6M95 215l17 4m75 1 16-5"
                stroke={cream}
                strokeWidth="5"
                strokeDasharray={w.tie === "mint" ? "1 7" : "20"}
              />
            )}
            <rect x="130" y="216" width="30" height="23" rx="9" fill={w.tie === "royal" ? "#f7ce33" : tie} />
          </g>
        )}
        <g transform="rotate(-5 150 135)">
          {[0, 1].map((i) => (
            <g key={i} transform={i ? "translate(300) scale(-1 1)" : ""}>
              <circle cx="61" cy="76" r="37" fill={fur} />
              <circle cx="61" cy="76" r="22" fill="#ffab83" strokeWidth="4" />
            </g>
          ))}
          <path fill={fur} d="M38 137C38 68 94 40 150 40S262 68 262 137Q267 218 150 217Q33 218 38 137Z" />
          <path
            fill={ink}
            stroke="none"
            d="M130 43Q146 119 166 43M109 46Q122 95 132 42M173 42Q178 98 197 47M41 108Q101 129 39 128M38 142Q99 148 43 161M257 108Q199 129 261 128M260 142Q202 148 255 161"
          />
          <path
            fill={cream}
            stroke="none"
            d="M49 170Q62 139 115 152Q150 131 185 152Q238 139 251 170Q239 214 150 214Q61 214 49 170Z"
          />
          {[100, 200].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="133" rx="14" ry="20" fill={ink} stroke="none" />
              <ellipse cx={x - 4} cy="125" rx="5" ry="7" fill="white" stroke="none" />
              <ellipse cx={x + (x < 150 ? -17 : 17)} cy="162" rx="12" ry="7" fill="#ff9081" stroke="none" />
              <path d={"M" + (x - 10) + " 101q10-10 20-1"} fill="none" />
            </g>
          ))}
          <path fill="#a02e46" d="M126 167Q148 161 174 167Q173 199 150 199Q127 199 126 167Z" />
          <path d="M135 188q15-14 30 0q-15 17-30 0" fill="#ff8291" stroke="none" />
          <path d="M118 161Q129 177 150 160Q171 177 182 161" fill={milk} />
          <path fill={ink} d="M140 151Q150 146 160 151Q150 166 140 151Z" />
          <Glasses id={w.eyes} />
          <Hat id={w.hat} />
        </g>
        <g transform="rotate(-20 39 176)">
          <ellipse cx="39" cy="176" rx="28" ry="29" fill={cream} />
          <ellipse cx="39" cy="184" rx="13" ry="10" fill="#ff8882" stroke="none" />
          {[24, 39, 54].map((x) => (
            <circle key={x} cx={x} cy={x === 39 ? 158 : 165} r="5" fill="#ff8882" stroke="none" />
          ))}
        </g>
      </g>
    </svg>
  )
}
