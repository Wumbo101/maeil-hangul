import { useEffect, useState, useRef } from "react"
import { Link } from "react-router-dom"
import { Gem, ChevronRight, Check, ArrowLeft, ShoppingBag } from "lucide-react"
import { asset } from "@/lib/asset"
import { useProgress } from "@/lib/progress"
import { FREEZE_CAP } from "@/lib/streak"
import { badges, balance, catalog, categories, empty, level, type Category, type Item } from "@/lib/rewards"
import { AudioButton } from "@/components/AudioButton"
import "./shop.css"

type Worn = Record<string, string>
import { Tiger } from "@/components/Tiger"
import { BadgeGoal } from "@/components/BadgeGoal"
import { pins, slotFor, lastPurchase, byId } from "@/lib/rewards"
import { Snowflake, Undo2 } from "lucide-react"
import type { CSSProperties } from "react"
function pinned(w: Worn) {
  return pins.map((key) => byId(w[key])).filter((item): item is Item => !!item)
}
function Props({ worn }: { worn: Worn }) {
  return (
    <div className="objects">
      {["plant", "books", "lamp"].map((key) =>
        worn[key] ? (
          <img
            key={key}
            data-place={key}
            src={asset("room/" + worn[key] + ".webp")}
            alt={byId(worn[key])?.name}
          />
        ) : null,
      )}
    </div>
  )
}
function CardArt({ item }: { item: Item }) {
  if (item.tint)
    return (
      <svg className="card-art" viewBox="0 0 240 150" role="img" aria-label={item.name}>
        <rect width="240" height="150" fill={item.tint} />
        <circle cx="185" cy="48" r="60" fill="#fff" opacity=".15" />
        {[0, 1, 2].map((n) => (
          <path
            key={n}
            fill={n === 2 ? "#1d1842" : "#fff"}
            opacity={n === 2 ? ".28" : ".16"}
            d={"M0 " + (94 + n * 14) + "q60 -40 120 -8t120 -5v80H0Z"}
          />
        ))}
        <text x="16" y="43" fontFamily="Jua" fontSize="30" fill="white">
          {item.word}
        </text>
        <text
          x="16"
          y="63"
          fontFamily="Nunito Variable,sans-serif"
          fontWeight="900"
          fill="#fff"
          fontSize="12"
        >
          {item.name}
        </text>
        <g transform="rotate(10 178 76)">
          <rect
            x="132"
            y="29"
            width="94"
            height="96"
            rx="5"
            fill="#fff1c9"
            stroke="#fff1c9"
            strokeDasharray="4 4"
            strokeWidth="6"
          />
          <rect x="137" y="34" width="84" height="86" rx="5" fill={item.tint} opacity=".21" />
          <text
            x="179"
            y="99"
            textAnchor="middle"
            fontFamily="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji"
            fontSize="61"
          >
            {item.icon}
          </text>
        </g>
        <g opacity=".85" fill="none" stroke="#fff" strokeWidth="2">
          <circle cx="99" cy="107" r="22" />
          <circle cx="99" cy="107" r="17" />
          {[0, 7, 14].map((n) => (
            <path key={n} d={"M10 " + (101 + n) + "q12 -6 28 0t33 0"} />
          ))}
        </g>
      </svg>
    )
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
  const frame = byId(worn.shelf)
  const earned = badges.filter(([n]) => xp >= n).slice(-4)
  return (
    <div
      className="shelf"
      data-shelf={worn.shelf}
      data-style={
        frame?.tint ? catalog.filter((i) => i.category === "Displays").indexOf(frame) % 9 : undefined
      }
      style={{ "--trim": frame?.tint } as CSSProperties}
    >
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
  const cards = pinned(worn)
  return (
    <div className="studio" style={{ backgroundImage: "url(" + asset("room/room.webp") + ")" }}>
      <div className="board" data-count={cards.length}>
        {cards.length ? (
          cards.map((card) => (
            <div className="print" key={card.id}>
              <CardArt item={card} />
            </div>
          ))
        ) : (
          <div className="poster">
            매일<small>한글</small>
          </div>
        )}
      </div>
      <div className="ledge">
        <Shelf worn={worn} xp={xp} />
      </div>
      <Tiger mini worn={worn} />
      <Props worn={worn} />
    </div>
  )
}

export function RewardLink() {
  const { state } = useProgress()
  const worn = state.locker?.worn ?? {}
  const cards = pinned(worn)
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
      <BadgeGoal xp={state.xp} />
      {(cards.length > 0 || worn.plant || worn.books || worn.lamp || worn.shelf) && (
        <div className="collection">
          {cards.map((card) => (
            <CardArt key={card.id} item={card} />
          ))}
          <Props worn={worn} />
          {worn.shelf && <Shelf worn={worn} xp={state.xp} />}
        </div>
      )}
    </Link>
  )
}

const help: Record<Category, string> = {
  Outfits: "Dress your tiger from ears to paws. Mix one piece from each slot.",
  Room: "Style the left, center and right of your desk. Equip one piece in each spot.",
  Themes: "Change the app colors. Light and dark mode still work with every palette.",
  Freezes:
    "Each freeze automatically covers one missed day if you have enough for the gap. Get one free every 7 streak days.",
  Displays: "Frame your four newest badges. Earn badges with XP and change the shelf here.",
  Postcards: "Tap the speaker to hear the Korean name. Pin up to four cards. Remove one to free a spot.",
}
export function Shop() {
  const { state, redeemItem, undoPurchase } = useProgress()
  const [category, setCategory] = useState<Category>("Outfits")
  const [preview, setPreview] = useState<Item | null>(null)
  const [notice, setNotice] = useState("")
  const locker = state.locker ?? empty
  const gems = balance(state)
  const receipt = lastPurchase(state)
  const [filter, setFilter] = useState("All")
  const [slot, setSlot] = useState("")
  const slots: Record<string, string> = {
    hat: "Hats",
    tie: "Scarves",
    eyes: "Glasses",
    feet: "Shoes",
    top: "Tops",
    plant: "Left",
    books: "Center",
    lamp: "Right",
  }
  const available = catalog.filter((i) => i.category === category)
  const choices = available.filter(
    (i) =>
      (!slot || slot === i.slot) &&
      (filter === "All" ||
        (filter === "Owned"
          ? locker.owned.includes(i.id)
          : filter === "Affordable"
            ? i.price <= gems && !locker.owned.includes(i.id)
            : filter === "5–15"
              ? i.price <= 15
              : filter === "16–74"
                ? i.price > 15 && i.price < 75
                : i.price >= 75)),
  )
  const pos = preview && slotFor(locker.worn, preview)
  const worn = preview && pos ? { ...locker.worn, [pos]: preview.id } : locker.worn
  useEffect(() => {
    if (preview?.slot !== "theme") return
    document.documentElement.dataset.palette = preview.id
    document.documentElement.dataset.motif = preview.icon ?? ""
    document.documentElement.style.setProperty("--pigment", preview.tint ?? "")
    return () => {
      document.documentElement.dataset.palette = locker.worn.theme ?? ""
      document.documentElement.dataset.motif = byId(locker.worn.theme)?.icon ?? ""
      document.documentElement.style.setProperty("--pigment", byId(locker.worn.theme)?.tint ?? "")
    }
  }, [preview, locker.worn])
  const scroll = useRef(0)
  const full = state.streak.freezes >= FREEZE_CAP
  function select(item: Item) {
    const owned = locker.owned.includes(item.id)
    const target = slotFor(locker.worn, item)
    if (!target) {
      setNotice("Your wall is full. Remove a pinned postcard first.")
      return
    }
    if (!owned && preview !== item) {
      scroll.current = window.scrollY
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
        : locker.worn[target] === item.id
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
      <div role="status" className="shop-notice">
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
            <button
              onClick={() => {
                setPreview(null)
                requestAnimationFrame(() => window.scrollTo(0, scroll.current))
              }}
            >
              Cancel
            </button>
          </div>
        ) : (
          notice
        )}
      </div>

      <div className="reward-line">
        <b>Level {level(state.xp)}</b>
        <div className="xp-meter">
          <i style={{ width: (state.xp % 250) / 2.5 + "%" }} />
        </div>
        <small>{state.xp.toLocaleString()} XP</small>
      </div>
      <BadgeGoal xp={state.xp} />
      {!preview && receipt && (
        <button
          className="refund"
          onClick={() => {
            undoPurchase(receipt.id)
            setPreview(null)
            setNotice(receipt.cost + " gems refunded")
          }}
        >
          <Undo2 size={16} /> Undo purchase · {byId(receipt.id)?.name} (+{receipt.cost})
        </button>
      )}
      <div className="shop-tabs">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={c === category}
            onClick={() => {
              setCategory(c)
              setFilter("All")
              setSlot("")
              setPreview(null)
              setNotice("")
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <p>{help[category]}</p>
      {category !== "Freezes" && (
        <div className="filterline">
          <b>
            {choices.length} / {available.length}
          </b>
          {["Outfits", "Room"].includes(category) && (
            <select
              aria-label="Item type"
              value={slot}
              onChange={(e) => {
                setSlot(e.target.value)
                setPreview(null)
              }}
            >
              <option value="">All styles</option>
              {[...new Set(available.map((i) => i.slot))].map((s) => (
                <option key={s} value={s}>
                  {slots[s]}
                </option>
              ))}
            </select>
          )}
          <select
            aria-label="Price and ownership"
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value)
              setPreview(null)
            }}
          >
            {["All", "Owned", "Affordable", "5–15", "16–74", "75+"].map((f) => (
              <option value={f} key={f}>
                {f === "All" ? "All prices" : /^[0-9]/.test(f) ? f + " gems" : f}
              </option>
            ))}
          </select>
        </div>
      )}
      {category === "Postcards" && (
        <div className="pinned-tools">
          <b>{pinned(locker.worn).length} / 4 pinned</b>
          {pinned(locker.worn).map((c) => (
            <button key={c.id} onClick={() => select(c)}>
              Remove {c.word}
            </button>
          ))}
        </div>
      )}
      {!choices.length && <p>No matching items. Try another filter.</p>}
      {category === "Freezes" && (
        <b>
          {state.streak.freezes} / {FREEZE_CAP} freezes stored
        </b>
      )}
      <div className="wares">
        {choices.map((item) => {
          const active = Object.values(locker.worn).includes(item.id)
          const owned = locker.owned.includes(item.id)
          const trying = preview === item
          const capped = item.id === "freeze" && full
          const filled = !slotFor(locker.worn, item)
          const label = filled
            ? "Wall full"
            : capped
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
              ) : item.category === "Room" ? (
                <img
                  loading="lazy"
                  className="prop-preview"
                  alt=""
                  src={asset("room/" + item.id + ".webp")}
                />
              ) : item.category === "Themes" ? (
                <div
                  className="theme-demo"
                  data-pattern={item.icon}
                  style={
                    { "--pigment": item.tint ?? (item.id === "sea" ? "#006e7f" : "#b12965") } as CSSProperties
                  }
                >
                  한<span>가 나 다</span>
                </div>
              ) : (
                <Snowflake size={42} />
              )}
              <b>{item.name}</b>
              {item.word && <AudioButton text={item.word} />}
              {slots[item.slot] && <small>{slots[item.slot]}</small>}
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
                disabled={filled || capped || (trying && gems < item.price)}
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
        <h2 id="badges">My badges</h2>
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
