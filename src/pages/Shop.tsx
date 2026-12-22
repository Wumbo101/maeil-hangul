import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Gem, ChevronRight, Check, ArrowLeft, ShoppingBag } from "lucide-react"
import { asset } from "@/lib/asset"
import { useProgress } from "@/lib/progress"
import { FREEZE_CAP } from "@/lib/streak"
import { badges, balance, catalog, categories, empty, level, type Category, type Item } from "@/lib/rewards"
import { AudioButton } from "@/components/AudioButton"
import "./shop.css"

type Worn = Record<string, string>
export function Tiger({ worn = {}, mini = false }: { worn?: Worn; mini?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={mini ? "tiger-mini" : "tiger-art"}
      viewBox={mini ? "970 0 985 778" : "0 0 2021 778"}
      width={mini ? 985 : 2021}
      height="778"
    >
      <image href={asset("tiger.webp")} width="2021" height="778" />
      <g stroke="#4c122a" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round">
        {worn.hat === "berry" && (
          <g transform="rotate(10 1430 108)">
            <path fill="#f03b59" d="M1245 132Q1290 10 1430 11Q1570 10 1615 132Q1430 76 1245 132Z" />
            <path
              fill="#70cc67"
              d="M1430 20Q1360 5 1335 49L1410 42L1430 76L1453 41L1520 44Q1480 7 1430 20Z"
            />
            <path stroke="#ffda95" d="M1328 85l4 6m45-28 3 5m100-4 3 6m42 10 6 7" />
            <path d="M1242 132Q1420 78 1615 132" stroke="#731632" strokeWidth="33" />
            <path d="M1242 132Q1420 78 1615 132" stroke="#ff8a92" strokeWidth="17" />
          </g>
        )}
        {worn.hat === "crown" && (
          <g transform="rotate(9 1440 80)">
            <path fill="#ffcc33" d="M1340 112L1300 27L1385 55L1430 9L1482 54L1560 26L1520 112Z" />
            <path stroke="#fff7af" d="M1362 86h136" />
            <circle fill="#10d6c5" cx="1430" cy="61" r="19" />
          </g>
        )}
        {worn.eyes && (
          <g
            transform="rotate(11 1400 245)"
            fill="#cdefff"
            fillOpacity=".15"
            stroke="#242447"
            strokeWidth="17"
          >
            <circle cx="1304" cy="245" r="81" />
            <circle cx="1496" cy="245" r="81" />
            <path fill="none" d="M1385 234q15-14 30 0M1223 225l-50-19m403 19 67-12" />
            <path stroke="white" strokeWidth="11" d="M1249 218l20-22m172 22 20-22" />
          </g>
        )}
        {worn.tie && (
          <g transform="rotate(8 1365 480)">
            <path
              fill="#fa4267"
              d="M1365 474Q1208 334 1269 548Q1310 560 1365 500Q1526 606 1460 414Q1434 402 1365 474Z"
            />
            <circle fill="#ffe298" cx="1365" cy="481" r="34" />
          </g>
        )}
      </g>
    </svg>
  )
}

function CardArt({ item }: { item: Item }) {
  const snow = item.id === "snow",
    city = item.id === "seoul",
    dawn = item.id === "sunrise"
  return (
    <svg className="card-art" viewBox="0 0 240 150" role="img" aria-label={item.name}>
      <rect
        width="240"
        height="150"
        fill={city ? "#383683" : dawn ? "#ff9483" : snow ? "#96c6f4" : "#55cfc5"}
      />
      <circle cx="181" cy={dawn ? 90 : 45} r={dawn ? 44 : 23} fill="#fff4bd" />
      <path fill={city ? "#8365d4" : "#4375a9"} d="M0 115L49 70L80 82L120 49L151 69L165 69L240 112V150H0Z" />
      {!city && !dawn && <path fill="white" d="M92 72L120 49L151 69L130 67L119 76L113 65Z" />}
      {city && (
        <g fill="#251c54">
          <path d="M0 101H24V86H49V114H65V88H84V98H140V110H175V90H190V99H217V77H240V150H0Z" />
          <path d="M103 112L109 57H101V44H111V17H115V44H124V57H117L124 112Z" />
          <path stroke="#ffdc90" strokeWidth="4" strokeDasharray="6 5" d="M5 120h231M24 130h205M103 49h22" />
        </g>
      )}
      {!city && (
        <path fill={snow ? "#effbff" : dawn ? "#277a96" : "#175e62"} d="M0 90Q40 83 103 113T240 86V150H0Z" />
      )}
      {dawn && <path stroke="#fff3b0" strokeWidth="4" d="M140 124h60m-49 9h30m-18 8h29" />}
      {snow &&
        Array.from({ length: 24 }, (_, i) => (
          <circle key={i} cx={(i * 61) % 240} cy={(i * 17) % 110} r="2.4" fill="white" />
        ))}
      <text x="12" y="33" fill="white" fontSize="24" fontFamily="Jua">
        {item.word}
      </text>
    </svg>
  )
}

function Shelf({ worn, xp }: { worn: Worn; xp: number }) {
  const earned = badges.filter(([n]) => xp >= n).slice(-4)
  return (
    <div className="shelf" data-shelf={worn.shelf}>
      {earned.length ? (
        earned.map(([, title, icon]) => (
          <span key={title} title={title} aria-label={title}>
            {icon}
          </span>
        ))
      ) : (
        <small>First badge · 100 XP</small>
      )}
    </div>
  )
}
function Room({ worn, xp }: { worn: Worn; xp: number }) {
  const pin = catalog.find((c) => c.id === worn.pin)
  return (
    <div className="studio" data-scene={worn.theme}>
      <div className="wall">
        <Shelf worn={worn} xp={xp} />
        {pin ? (
          <div className="pin">
            <CardArt item={pin} />
          </div>
        ) : (
          <span className="empty-pin">매일</span>
        )}
      </div>
      <Tiger mini worn={worn} />
      <div className="desk">
        {worn.plant && <span>🪴</span>}
        {worn.books && <span>📚</span>}
        {worn.lamp && <span>🌙</span>}
      </div>
    </div>
  )
}

export function RewardLink() {
  const { state } = useProgress()
  const worn = state.locker?.worn ?? {}
  const pin = catalog.find((c) => c.id === worn.pin)
  return (
    <Link to="/shop" className="reward-link">
      <div className="reward-line">
        <ShoppingBag size={20} />
        My study room{" "}
        <strong aria-label={balance(state) + " gems"}>
          <Gem size={18} />
          {balance(state)}
        </strong>
        <ChevronRight size={18} />
      </div>
      <div className="reward-line">
        <small>Level {level(state.xp)}</small>
        <div className="xp-meter">
          <i style={{ width: (state.xp % 250) / 2.5 + "%" }} />
        </div>
        <small>{250 - (state.xp % 250)} XP to go</small>
      </div>
      {(pin || worn.plant || worn.books || worn.lamp || worn.shelf) && (
        <div className="collection">
          {pin && <CardArt item={pin} />}
          <span>
            {worn.plant && "🪴"}
            {worn.books && "📚"}
            {worn.lamp && "🌙"}
          </span>
          {worn.shelf && <Shelf worn={worn} xp={state.xp} />}
        </div>
      )}
    </Link>
  )
}

const help: Record<Category, string> = {
  Outfits: "Mix hats, glasses and bows. Tap the tiger on Home to come back here.",
  Room: "Add pieces to your desk. Each one can be moved in or out for free once owned.",
  Themes: "Change the app colors. Light and dark mode still work with every palette.",
  Freezes:
    "Each freeze automatically covers one missed day if you have enough for the gap. Get one free every 7 streak days.",
  Displays: "Frame your four newest badges. Earn badges with XP and change the shelf here.",
  Postcards: "Tap the speaker to hear the Korean name. Pin one card at a time above your desk.",
}
export function Shop() {
  const { state, redeemItem } = useProgress()
  const [category, setCategory] = useState<Category>("Outfits")
  const [preview, setPreview] = useState<Item | null>(null)
  const [notice, setNotice] = useState("")
  const locker = state.locker ?? empty
  const gems = balance(state)
  const worn = preview ? { ...locker.worn, [preview.slot]: preview.id } : locker.worn
  useEffect(() => {
    if (preview?.slot !== "theme") return
    document.documentElement.dataset.palette = preview.id
    return () => {
      document.documentElement.dataset.palette = locker.worn.theme ?? ""
    }
  }, [preview, locker.worn])
  const full = state.streak.freezes >= FREEZE_CAP
  function select(item: Item) {
    const owned = locker.owned.includes(item.id)
    if (!owned && preview !== item) {
      setPreview(item)
      document.querySelector(".studio")?.scrollIntoView({ block: "start" })
      setNotice("")
      return
    }
    if (!owned && item.price > gems) return
    redeemItem(item.id)
    setNotice(
      item.id === "freeze"
        ? "Freeze added"
        : locker.worn[item.slot] === item.id
          ? item.name + " removed"
          : item.name + (owned ? " equipped" : " unlocked and equipped"),
    )
    setPreview(null)
  }
  return (
    <div className="narrow shop">
      <Link to="/" className="more">
        <ArrowLeft size={17} /> Home
      </Link>
      <div className="heading">
        <h1>Study room</h1>
        <strong>
          <Gem size={21} />
          {gems}
        </strong>
      </div>
      <Room worn={worn} xp={state.xp} />
      <div className="reward-line">
        <b>Level {level(state.xp)}</b>
        <div className="xp-meter">
          <i style={{ width: (state.xp % 250) / 2.5 + "%" }} />
        </div>
        <small>{state.xp.toLocaleString()} XP</small>
      </div>
      <div className="shop-tabs">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={c === category}
            onClick={() => {
              setCategory(c)
              setPreview(null)
              setNotice("")
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <p>{help[category]}</p>
      {category === "Freezes" && (
        <b>
          {state.streak.freezes} / {FREEZE_CAP} freezes stored
        </b>
      )}
      <div role="status">
        {preview ? (
          <div className="preview">
            <span>{preview.name}</span>
            <button
              className="preview-buy"
              disabled={gems < preview.price || (preview.id === "freeze" && full)}
              onClick={() => select(preview)}
            >
              {gems < preview.price
                ? preview.price - gems + " more needed"
                : "Buy · " + preview.price + " gems"}
            </button>
            <button onClick={() => setPreview(null)}>Cancel</button>
          </div>
        ) : (
          notice
        )}
      </div>
      <div className="wares">
        {catalog
          .filter((c) => c.category === category)
          .map((item) => {
            const active = locker.worn[item.slot] === item.id
            const owned = locker.owned.includes(item.id)
            const trying = preview === item
            const capped = item.id === "freeze" && full
            const label = capped
              ? "Storage full"
              : active
                ? "Remove"
                : owned
                  ? "Equip"
                  : trying
                    ? gems >= item.price
                      ? "Buy · " + item.price + " gems"
                      : item.price - gems + " more needed"
                    : "Preview"
            return (
              <article key={item.id} className="ware" data-selected={trying || active}>
                {item.word ? (
                  <CardArt item={item} />
                ) : item.category === "Outfits" ? (
                  <Tiger mini worn={{ ...locker.worn, [item.slot]: item.id }} />
                ) : item.category === "Displays" ? (
                  <Shelf worn={{ shelf: item.id }} xp={1000} />
                ) : (
                  <span className="merch">
                    {
                      { plant: "🪴", light: "🌙", books: "📚", cherry: "🌸", sea: "🌊", freeze: "❄️" }[
                        item.id
                      ]
                    }
                  </span>
                )}
                <b>{item.name}</b>
                {item.word && <AudioButton text={item.word} />}
                {item.category === "Themes" && <div className={"swatch " + item.id} />}
                {!owned && (
                  <span className="gem-price">
                    <Gem size={15} />
                    {item.price} gems
                  </span>
                )}
                {owned && <small>{active ? "✓ In use" : "Owned"}</small>}
                <button
                  aria-label={label + " · " + item.name}
                  className="shop-button"
                  disabled={capped || (trying && gems < item.price)}
                  onClick={() => select(item)}
                >
                  {trying && gems >= item.price && <Check size={16} />}
                  {label}
                </button>
              </article>
            )
          })}
      </div>
      <section className="panel">
        <h2>My badges</h2>
        <p>Earn a level every 250 XP. Your XP stays with you when you spend gems.</p>
        <div className="badge-grid">
          {badges.map(([n, name, icon]) => (
            <div key={name} data-earned={state.xp >= n}>
              <span>{icon}</span>
              <b>{name}</b>
              <small>{state.xp >= n ? "Earned" : n.toLocaleString() + " XP"}</small>
            </div>
          ))}
        </div>
      </section>
      <section className="panel">
        <h2>How to earn gems</h2>
        <p>
          First clear · 10 gems
          <br />
          First boss win · 25 gems
          <br />
          Every successful replay · 1 gem
        </p>
        <p>Past completions count too. Your collection and progress are saved in this browser.</p>
      </section>
    </div>
  )
}
