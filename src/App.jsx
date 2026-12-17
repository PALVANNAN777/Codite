import { useEffect, useRef, useState } from "react";

const BOOKINGS_KEY = "sprouts-land-bookings";
const ASSET_BASE = `${import.meta.env.BASE_URL}assets/`;

const characters = [
  { name: "Pink", color: "#f29ab5", shadow: "#bc587b", accent: "#ffcfdb", detail: "A bright little optimist who finds wonder in every wildflower.", item: "flower", asset: "lily", sheetHeight: 469 },
  { name: "Light Blue", color: "#87c9e8", shadow: "#458eaf", accent: "#c5efff", detail: "A gentle daydreamer who knows every quiet stream by heart.", item: "leaf", asset: "bob", sheetHeight: 470 },
  { name: "Black", color: "#41444c", shadow: "#242932", accent: "#a7e2bb", detail: "A thoughtful night-owl with a soft spot for tiny things.", item: "mushroom", asset: "bat", sheetHeight: 516 },
  { name: "Yellow", color: "#f5cf62", shadow: "#c18a32", accent: "#fff1a6", detail: "A sunny explorer who is always first to say hello.", item: "star", asset: "honey", sheetHeight: 454 },
  { name: "Rainbow", color: "#d8a8ed", shadow: "#9263bd", accent: "#fff0a5", detail: "A little bit of every color, and a whole lot of magic.", item: "rainbow", asset: "twinkle", sheetHeight: 474 }
];

const features = [
  { title: "Whimsical Pixel World", icon: "world", text: "Wander through hand-crafted landscapes, from golden mornings to starry twilight." },
  { title: "Charming Companion Cast", icon: "friends", text: "Meet five colorful friends, each bringing their own lively charm to every outing." },
  { title: "Grow & Nurture", icon: "grow", text: "Plant, water, and care for tiny shoots as they blossom into a lively little world." },
  { title: "Relaxed Exploration", icon: "explore", text: "Follow winding trails and discover the small, lovely things hidden along the way." }
];

const environments = [
  { name: "Sunpetal Meadow", mood: "Warm • Welcoming", text: "A bright, breezy place to meet your new friends and make the first little footprints.", scene: "meadow", asset: "environment-01.png" },
  { name: "Mosswood Hollow", mood: "Quiet • Curious", text: "Wander beneath leafy canopies where mushrooms glow and the forest keeps gentle secrets.", scene: "forest", asset: "environment-02.png" },
  { name: "Harvest Fields", mood: "Fresh • Flourishing", text: "Follow winding farm paths through a peaceful patchwork of growing fields and streams.", scene: "meadow", asset: "environment-03.png" },
  { name: "Moonlit Lake", mood: "Dreamy • Peaceful", text: "Settle beside still waters under a dusky sky and listen to the evening settle in.", scene: "ridge", asset: "environment-04.png" }
];

const gallery = [
  { title: "A new little beginning", scene: "meadow", asset: "gameplay-01.png", alt: "Pink and Light Blue tending a garden in the game" },
  { title: "A little harvest", scene: "meadow", asset: "gameplay-02.png", alt: "Friends planting seeds and caring for garden beds" },
  { title: "Twilight gathering", scene: "ridge", asset: "gameplay-03.png", alt: "Rainbow and Black gathering glowing sprouts at night" },
  { title: "A place to call home", scene: "meadow", asset: "gameplay-04.png", alt: "Friends building a greenhouse in their new land" }
];

const promotionalArtwork = [
  { src: "promo/frame-1.png", title: "A garden grown with kindness", alt: "The friends tending a flourishing garden at sunset" },
  { src: "promo/frame-2.png", title: "A world full of little wonders", alt: "Five friends exploring a path through their pixel-art world" },
  { src: "promo/frame-3.png", title: "Together beneath the old tree", alt: "The five friends gathered beneath a glowing tree at night" },
  { src: "promo/frame-4.png", title: "Follow the winding path", alt: "The five friends walking together through a bright meadow" }
];

const navigationLinks = [
  { label: "The game", href: "#about", section: "about" },
  { label: "Friends", href: "#characters", section: "characters" },
  { label: "Features", href: "#features", section: "features" },
  { label: "World", href: "#world", section: "world" },
  { label: "Gallery", href: "#gallery", section: "gallery" }
];

function readBookings() {
  const raw = localStorage.getItem(BOOKINGS_KEY);
  if (raw === null) return [];
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed) || parsed.some((record) =>
    !record || typeof record.id !== "string" || typeof record.name !== "string" ||
    typeof record.email !== "string" || !["Steam", "Epic Games Store"].includes(record.platform)
  )) {
    throw new Error("Saved booking data is invalid.");
  }
  return parsed;
}

function createBookingId(existingBookings) {
  const existingIds = new Set(existingBookings.map((record) => record.id));
  for (let attempt = 0; attempt < 5; attempt += 1) {
    let token;
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      token = crypto.randomUUID().replace(/-/g, "").toUpperCase();
    } else if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
      token = Array.from(crypto.getRandomValues(new Uint8Array(16)), (value) => value.toString(16).padStart(2, "0")).join("").toUpperCase();
    } else {
      token = `${Date.now().toString(16)}${Math.random().toString(16).slice(2)}`.toUpperCase();
    }
    const id = `SL-${token}`;
    if (!existingIds.has(id)) return id;
  }
  throw new Error("A unique booking ID could not be generated. Please try again.");
}

function Logo({ small = false }) {
  return (
    <svg className={small ? "logo-mark logo-mark-small pixel" : "logo-mark pixel"} viewBox="0 0 96 88" role="img" aria-label="Sprouts and Lands logo">
      <rect x="41" y="6" width="14" height="11" fill="#f3cb68" /><rect x="34" y="17" width="28" height="12" fill="#f3cb68" />
      <rect x="41" y="29" width="14" height="12" fill="#f3cb68" /><rect x="45" y="39" width="6" height="18" fill="#9cbd77" />
      <rect x="18" y="43" width="20" height="8" fill="#79ac73" /><rect x="24" y="35" width="14" height="8" fill="#79ac73" />
      <rect x="58" y="43" width="20" height="8" fill="#79ac73" /><rect x="58" y="35" width="14" height="8" fill="#79ac73" />
      <rect x="30" y="51" width="36" height="8" fill="#5f9268" /><rect x="38" y="59" width="20" height="13" fill="#5f9268" />
      <rect x="14" y="66" width="68" height="8" fill="#f1dfb8" /><rect x="21" y="75" width="54" height="5" fill="#f1dfb8" />
      <rect x="29" y="46" width="4" height="4" fill="#f6eee0" /><rect x="63" y="46" width="4" height="4" fill="#f6eee0" />
    </svg>
  );
}

function OfficialArtwork({ src, alt, className, fallback, loading = "lazy", fetchPriority }) {
  const [failed, setFailed] = useState(false);
  if (failed) return fallback || null;
  return <img key={src} className={className} src={`${ASSET_BASE}${src}`} alt={alt} loading={loading} fetchPriority={fetchPriority} decoding="async" onError={() => setFailed(true)} />;
}

function Scene({ kind = "meadow", className = "" }) {
  const night = kind === "ridge";
  const ground = kind === "brook" ? "#77b887" : kind === "forest" ? "#78a878" : night ? "#58765e" : "#8fc17d";
  return (
    <svg className={`scene-art pixel ${className}`} viewBox="0 0 480 300" role="img" aria-label={`${kind} pixel-art landscape`} preserveAspectRatio="xMidYMid slice">
      <rect width="480" height="300" fill={night ? "#435975" : kind === "forest" ? "#9dc8a1" : "#b8d9c7"} />
      {night ? <><rect x="48" y="36" width="8" height="8" fill="#fff1b1" /><rect x="126" y="73" width="6" height="6" fill="#fff1b1" /><rect x="354" y="40" width="8" height="8" fill="#fff1b1" /><rect x="408" y="93" width="6" height="6" fill="#fff1b1" /><rect x="208" y="30" width="7" height="7" fill="#fff1b1" /><rect x="328" y="100" width="7" height="7" fill="#fff1b1" /></> :
        <><rect x="56" y="40" width="8" height="8" fill="#fdf1c5" /><rect x="64" y="40" width="8" height="8" fill="#fdf1c5" /><rect x="72" y="40" width="8" height="8" fill="#fdf1c5" /><rect x="64" y="32" width="8" height="8" fill="#fdf1c5" /></>}
      <path d="M0 164h88v-24h48v24h64v-34h72v34h74v-22h56v22h78v136H0z" fill={kind === "forest" ? "#739d78" : ground} />
      <path d="M0 210h92v-16h82v19h61v-18h85v17h68v-19h92v107H0z" fill={kind === "forest" ? "#5f8c68" : night ? "#496d58" : "#74ad70"} />
      {kind === "brook" ? <><path d="M195 154h40v16h-24v16h32v16h-30v16h44v18h-37v18h47v16H0v-30h172v-17h-38v-16h52v-18h-42v-15h51z" fill="#78c9d2" /><path d="M0 252h170v-13h46v13h-22v10H0zm270-36h40v10h-25v10h55v10h-78v-11h8z" fill="#c6f0dd" /></> :
        <path d="M178 300q12-58 52-87 34-27 79-32 48-5 72-27 20-18 25-42 14 35-2 64-22 39-66 54-45 16-76 25-36 12-46 45z" fill={night ? "#9e9a80" : "#d4bd86"} />}
      <g><rect x="42" y="108" width="16" height="76" fill="#7b573d" /><rect x="28" y="83" width="44" height="32" fill="#51815c" /><rect x="20" y="98" width="58" height="25" fill="#629567" /><rect x="33" y="75" width="34" height="24" fill="#6fa16d" /></g>
      <g><rect x="374" y="104" width="16" height="71" fill="#76563d" /><rect x="359" y="79" width="45" height="34" fill="#4c7e59" /><rect x="350" y="96" width="61" height="27" fill="#669565" /><rect x="365" y="70" width="34" height="25" fill="#77a86d" /></g>
      {kind === "forest" && <g><rect x="118" y="85" width="14" height="90" fill="#75513a" /><rect x="100" y="64" width="51" height="35" fill="#3f7655" /><rect x="89" y="81" width="72" height="26" fill="#588b62" /><rect x="272" y="70" width="16" height="90" fill="#75513a" /><rect x="254" y="52" width="52" height="35" fill="#457b56" /><rect x="244" y="71" width="72" height="26" fill="#5e9367" /></g>}
      <g transform="translate(215 190)"><rect x="8" y="14" width="26" height="22" fill="#f2a0b7" /><rect x="3" y="22" width="36" height="12" fill="#f2a0b7" /><rect x="12" y="20" width="4" height="5" fill="#34433c" /><rect x="26" y="20" width="4" height="5" fill="#34433c" /><rect x="18" y="29" width="5" height="3" fill="#9f576d" /><rect x="15" y="8" width="7" height="8" fill="#5e9866" /><rect x="22" y="5" width="8" height="7" fill="#7cb779" /></g>
      <g fill="#f6edce"><rect x="88" y="205" width="6" height="8" /><rect x="82" y="211" width="18" height="5" /><rect x="91" y="199" width="5" height="7" /></g>
      <g fill="#f2c56b"><rect x="334" y="228" width="5" height="8" /><rect x="328" y="234" width="17" height="5" /><rect x="336" y="222" width="5" height="7" /></g>
      <rect x="0" y="286" width="480" height="14" fill="#355b45" opacity=".22" />
    </svg>
  );
}

function GameplayScreenFallback({ kind }) {
  const night = kind === "ridge";
  const water = kind === "brook";
  const sky = night ? "#445a76" : kind === "forest" ? "#a5c9a5" : "#b9d9c6";
  const grass = kind === "forest" ? "#568461" : night ? "#526e57" : "#78ad70";
  const character = characters[gallery.findIndex((screen) => screen.scene === kind) % characters.length];
  return (
    <svg className="gameplay-screen pixel" viewBox="0 0 240 360" role="img" aria-label={`${kind} gameplay screenshot illustration`} preserveAspectRatio="xMidYMid meet">
      <rect width="240" height="360" fill={sky} />
      {night ? <><rect x="34" y="46" width="5" height="5" fill="#fff1b1" /><rect x="176" y="73" width="5" height="5" fill="#fff1b1" /><rect x="124" y="34" width="4" height="4" fill="#fff1b1" /><rect x="208" y="123" width="4" height="4" fill="#fff1b1" /></> :
        <><rect x="27" y="47" width="8" height="8" fill="#fff0bd" /><rect x="35" y="40" width="8" height="8" fill="#fff0bd" /><rect x="43" y="47" width="8" height="8" fill="#fff0bd" /><rect x="35" y="55" width="8" height="8" fill="#fff0bd" /></>}
      <path d="M0 166h38v-30h42v22h42v-42h48v37h37v-25h33v232H0z" fill={grass} />
      <path d="M0 207h46v-19h45v25h39v-21h53v15h57v153H0z" fill={kind === "forest" ? "#477653" : night ? "#405d4c" : "#69a266"} />
      {kind === "forest" && <g><rect x="36" y="89" width="12" height="95" fill="#79583e" /><rect x="19" y="75" width="47" height="29" fill="#477a55" /><rect x="10" y="93" width="63" height="28" fill="#588d60" /><rect x="179" y="78" width="12" height="104" fill="#79583e" /><rect x="163" y="63" width="45" height="32" fill="#477a55" /><rect x="153" y="83" width="65" height="29" fill="#588d60" /></g>}
      {water ? <><path d="M0 218h64v20H42v18h56v17H75v22h57v17H0zm126-7h33v14h-21v18h45v16h-24v20h40v15h-73v-18h16v-19h-35v-17h19v-17h-20z" fill="#78c9d2" /><path d="M0 245h39v5H0zm108 44h34v5h-34zm51-50h24v5h-24z" fill="#c6f0dd" /></> :
        <path d="M77 360q15-75 64-109 34-24 67-35 22-8 32-27v171z" fill={night ? "#a39878" : "#d7c18b"} />}
      <g transform="translate(101 195)">
        <rect x="6" y="14" width="30" height="32" fill={character.color} /><rect x="1" y="22" width="40" height="17" fill={character.color} />
        <rect x="12" y="23" width="4" height="7" fill="#31453a" /><rect x="27" y="23" width="4" height="7" fill="#31453a" />
        <rect x="15" y="39" width="6" height="4" fill={character.shadow} /><rect x="11" y="46" width="10" height="12" fill={character.shadow} /><rect x="26" y="46" width="10" height="12" fill={character.shadow} />
        <rect x="15" y="7" width="7" height="9" fill="#5e9866" /><rect x="22" y="3" width="10" height="8" fill="#7cb779" />
      </g>
      <g fill="#f3e8c6"><rect x="19" y="205" width="5" height="8" /><rect x="14" y="211" width="15" height="4" /><rect x="209" y="267" width="5" height="8" /><rect x="204" y="273" width="15" height="4" /></g>
      <rect x="8" y="9" width="224" height="31" fill="#234533" opacity=".8" />
      <rect x="17" y="18" width="12" height="12" fill="#f2c56b" /><rect x="34" y="19" width="48" height="4" fill="#edf1dc" opacity=".95" /><rect x="34" y="26" width="31" height="3" fill="#b9c9a5" />
      <rect x="185" y="17" width="10" height="10" fill="#f2c56b" /><rect x="201" y="18" width="17" height="4" fill="#edf1dc" />
      <rect x="8" y="314" width="224" height="37" fill="#234533" opacity=".86" />
      <rect x="18" y="324" width="17" height="17" fill="#f2c56b" /><rect x="21" y="327" width="11" height="11" fill="#fff2c2" />
      <rect x="42" y="326" width="5" height="5" fill="#d2e5c4" /><rect x="52" y="326" width="5" height="5" fill="#d2e5c4" />
      <rect x="185" y="322" width="28" height="21" fill="#d9e8cc" opacity=".85" /><rect x="191" y="328" width="16" height="9" fill="#93b47c" />
    </svg>
  );
}

function GameplayScreen({ item }) {
  return <OfficialArtwork src={`gameplay/${item.asset}`} alt={item.alt} className="gameplay-screen pixel" fallback={<GameplayScreenFallback kind={item.scene} />} />;
}

function PixelSpriteFallback({ character, pose = "Front" }) {
  const c = characters.find((item) => item.name === character) || characters[0];
  const side = pose === "Side";
  const walk = pose === "Walk";
  const skinFill = c.name === "Rainbow" ? undefined : c.color;
  return (
    <svg className={`sprite sprite-enter pixel ${walk ? "sprite-walking" : ""}`} viewBox="0 0 160 180" role="img" aria-label={`${c.name}, ${pose.toLowerCase()} pose`}>
      <ellipse cx="80" cy="164" rx="43" ry="8" fill="#254536" opacity=".18" />
      {c.name === "Rainbow" && <><rect x="45" y="54" width="70" height="14" fill="#ee7b83" /><rect x="39" y="68" width="82" height="13" fill="#f4b65d" /><rect x="36" y="81" width="88" height="13" fill="#f2df75" /><rect x="38" y="94" width="84" height="13" fill="#7fc17e" /><rect x="43" y="107" width="74" height="13" fill="#76bade" /><rect x="51" y="120" width="58" height="10" fill="#aa8bd4" /></>}
      <g fill={skinFill || "#f0a6bf"}>
        {!side && <><rect x="49" y="61" width="62" height="57" /><rect x="41" y="75" width="78" height="34" /><rect x="54" y="51" width="52" height="15" /></>}
        {side && <><rect x="58" y="61" width="49" height="57" /><rect x="50" y="74" width="61" height="34" /><rect x="65" y="51" width="42" height="15" /></>}
      </g>
      {c.name !== "Rainbow" && <g fill={c.shadow}><rect x="49" y="105" width="62" height="14" /><rect x="59" y="119" width="16" height="19" /><rect x="87" y="119" width="16" height="19" /></g>}
      {c.name === "Rainbow" && <g><rect x="43" y="111" width="75" height="11" fill="#aa8bd4" /><rect x="58" y="121" width="18" height="18" fill="#76bade" /><rect x="87" y="121" width="18" height="18" fill="#f1a4bb" /></g>}
      {walk && <g fill={c.name === "Rainbow" ? "#76bade" : c.shadow}><rect x="48" y="132" width="24" height="10" /><rect x="90" y="130" width="22" height="10" /></g>}
      {!walk && <g fill={c.name === "Rainbow" ? "#76bade" : c.shadow}><rect x="55" y="134" width="23" height="9" /><rect x="84" y="134" width="23" height="9" /></g>}
      {c.name !== "Rainbow" && <rect x="54" y="58" width="54" height="8" fill={c.accent} />}
      <g fill="#273c35">
        <rect x={side ? "88" : "62"} y="79" width="7" height="11" /><rect x="94" y="82" width="7" height="11" />
      </g>
      <rect x={side ? "93" : "78"} y="101" width="9" height="4" fill={c.shadow || "#9b5875"} />
      {c.item === "flower" && <g><rect x="104" y="45" width="6" height="13" fill="#5e9d63" /><rect x="98" y="38" width="7" height="8" fill="#f8d268" /><rect x="109" y="38" width="7" height="8" fill="#f8d268" /><rect x="103" y="32" width="8" height="8" fill="#f29ab5" /></g>}
      {c.item === "leaf" && <g><rect x="104" y="45" width="5" height="18" fill="#4e9065" /><rect x="109" y="39" width="14" height="8" fill="#a2d998" /><rect x="98" y="45" width="12" height="8" fill="#73b982" /></g>}
      {c.item === "mushroom" && <g><rect x="108" y="45" width="8" height="13" fill="#eadfc5" /><rect x="101" y="41" width="22" height="8" fill="#e58e92" /><rect x="106" y="37" width="12" height="5" fill="#e58e92" /></g>}
      {c.item === "star" && <path d="M113 36v8h8v6h-8v8h-6v-8h-8v-6h8v-8z" fill="#fff0a5" />}
      {c.item === "rainbow" && <g><rect x="102" y="41" width="25" height="5" fill="#ee7b83" /><rect x="106" y="46" width="21" height="5" fill="#f4b65d" /><rect x="110" y="51" width="17" height="5" fill="#79b879" /></g>}
      <g fill={c.accent}><rect x="42" y="91" width="6" height="5" /><rect x="113" y="91" width="6" height="5" /></g>
    </svg>
  );
}

function PixelSprite({ character, pose = "Front" }) {
  const c = characters.find((item) => item.name === character) || characters[0];
  const [failed, setFailed] = useState(false);
  if (failed) return <PixelSpriteFallback character={character} pose={pose} />;
  return (
    <div
      className={`sprite sprite-enter pixel ${pose === "Walk" ? "sprite-walking" : ""}`}
      style={{ "--sprite-ratio": `448 / ${c.sheetHeight}`, "--pose-index": ["Front", "Side", "Walk"].indexOf(pose) }}
      role="img"
      aria-label={`${c.name}, ${pose.toLowerCase()} pose`}
    >
      <img className="sprite-sheet pixel" src={`${ASSET_BASE}characters/${c.asset}.png`} alt="" draggable="false" decoding="async" onError={() => setFailed(true)} />
    </div>
  );
}

function FeatureArt({ type }) {
  if (type === "friends") return <svg viewBox="0 0 80 68" className="pixel feature-art" aria-hidden="true"><rect x="7" y="19" width="24" height="24" fill="#ef9db4" /><rect x="3" y="25" width="32" height="13" fill="#ef9db4" /><rect x="12" y="26" width="4" height="6" fill="#32483a" /><rect x="23" y="26" width="4" height="6" fill="#32483a" /><rect x="46" y="14" width="27" height="29" fill="#83c7e2" /><rect x="41" y="22" width="36" height="15" fill="#83c7e2" /><rect x="51" y="24" width="4" height="6" fill="#32483a" /><rect x="64" y="24" width="4" height="6" fill="#32483a" /><rect x="20" y="49" width="39" height="5" fill="#63966b" /><rect x="28" y="41" width="5" height="11" fill="#63966b" /><rect x="52" y="40" width="5" height="13" fill="#63966b" /></svg>;
  if (type === "grow") return <svg viewBox="0 0 80 68" className="pixel feature-art" aria-hidden="true"><rect x="20" y="42" width="42" height="17" fill="#bd8353" /><rect x="14" y="38" width="54" height="8" fill="#d5a06b" /><rect x="38" y="22" width="5" height="17" fill="#5b9e65" /><rect x="43" y="20" width="17" height="8" fill="#80bf77" /><rect x="25" y="27" width="15" height="8" fill="#97cc79" /><rect x="30" y="14" width="9" height="9" fill="#f4d36d" /><rect x="25" y="19" width="18" height="5" fill="#f4d36d" /></svg>;
  if (type === "explore") return <svg viewBox="0 0 80 68" className="pixel feature-art" aria-hidden="true"><rect x="11" y="37" width="59" height="20" fill="#81b779" /><rect x="24" y="27" width="38" height="15" fill="#6ca46e" /><rect x="32" y="17" width="26" height="14" fill="#558b62" /><rect x="17" y="45" width="45" height="7" fill="#d6be87" /><rect x="48" y="28" width="5" height="7" fill="#f2eee0" /><rect x="43" y="29" width="5" height="5" fill="#34483a" /></svg>;
  return <svg viewBox="0 0 80 68" className="pixel feature-art" aria-hidden="true"><rect x="10" y="41" width="60" height="14" fill="#77ad73" /><rect x="14" y="30" width="22" height="15" fill="#619565" /><rect x="38" y="23" width="28" height="23" fill="#52845e" /><rect x="21" y="36" width="5" height="5" fill="#f6edce" /><rect x="47" y="31" width="5" height="5" fill="#f6edce" /><rect x="54" y="12" width="6" height="6" fill="#f2cc70" /><rect x="59" y="7" width="6" height="6" fill="#f2cc70" /></svg>;
}

function App() {
  const [selected, setSelected] = useState("Pink");
  const [pose, setPose] = useState("Front");
  const [walking, setWalking] = useState(false);
  const [reaction, setReaction] = useState("");
  const [environment, setEnvironment] = useState(0);
  const [promoIndex, setPromoIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [booking, setBooking] = useState(null);
  const [bookingError, setBookingError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [lookupId, setLookupId] = useState("");
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupError, setLookupError] = useState("");
  const lightboxCloseRef = useRef(null);
  const mobileMenuButtonRef = useRef(null);

  useEffect(() => {
    if (!walking) return undefined;
    const poses = ["Front", "Side", "Walk"];
    const timer = window.setInterval(() => {
      setPose((current) => poses[(poses.indexOf(current) + 1) % poses.length]);
    }, 650);
    return () => window.clearInterval(timer);
  }, [walking]);

  useEffect(() => {
    const sectionIds = ["about", "characters", "features", "world", "gallery", "release", "prebook"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-18% 0px -65% 0px", threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightbox === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    lightboxCloseRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox((current) => (current + 1) % gallery.length);
      if (event.key === "ArrowLeft") setLightbox((current) => (current - 1 + gallery.length) % gallery.length);
      if (event.key === "Tab") {
        const focusable = document.querySelectorAll(".lightbox button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [lightbox !== null]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        mobileMenuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const selectCharacter = (name) => {
    setSelected(name);
    setPose("Front");
    setWalking(false);
    setReaction("");
  };

  const react = () => {
    const responses = ["A tiny hello just for you!", "Did you see that little sprout?", "Let's wander somewhere lovely!"];
    setReaction(responses[Math.floor(Math.random() * responses.length)]);
  };

  const submitBooking = (event) => {
    event.preventDefault();
    setBookingError("");
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const platform = String(formData.get("platform") || "");
    const emailInput = event.currentTarget.elements.namedItem("email");
    if (!name || !email || !platform) {
      setBookingError("Please fill in every field to save your booking.");
      return;
    }
    if (!emailInput.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setBookingError("Please enter a valid email address.");
      return;
    }
    try {
      const records = readBookings();
      const record = { id: createBookingId(records), name, email, platform, createdAt: new Date().toISOString() };
      records.push(record);
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(records));
      setBooking(record);
      setCopyMessage("");
      event.currentTarget.reset();
    } catch (error) {
      setBookingError(error instanceof SyntaxError || error instanceof Error && error.message.includes("invalid")
        ? "Saved booking data is damaged. Your existing data was left untouched."
        : error instanceof Error && error.message.includes("booking ID")
          ? error.message
          : "Your browser couldn't save this booking. Check local storage settings and try again.");
    }
  };

  const lookupBooking = (event) => {
    event.preventDefault();
    setLookupError("");
    setLookupResult(null);
    const id = lookupId.trim().toUpperCase();
    if (!id) {
      setLookupError("Enter the booking ID from your confirmation.");
      return;
    }
    try {
      const saved = readBookings();
      const record = saved.find((item) => item.id.toUpperCase() === id);
      if (!record) {
        setLookupError("No booking found on this browser. Check the ID and try again.");
        return;
      }
      setLookupResult(record);
    } catch (error) {
      setLookupError(error instanceof SyntaxError || error instanceof Error && error.message.includes("invalid")
        ? "Saved booking data is damaged and couldn't be read."
        : "Saved bookings couldn't be read from this browser.");
    }
  };

  const copyBookingId = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard access is unavailable.");
      await navigator.clipboard.writeText(booking.id);
      setCopyMessage("Booking ID copied.");
    } catch {
      setCopyMessage("Copy is unavailable here. Select the ID above to copy it.");
    }
  };

  return (
    <>
      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Sprouts and Lands home"><Logo small /><span>SPROUTS<br />&amp; LANDS</span></a>
          <div className="nav-links">
            {navigationLinks.map((link) => <a key={link.section} className={activeSection === link.section ? "active" : ""} href={link.href} aria-current={activeSection === link.section ? "location" : undefined}>{link.label}</a>)}
          </div>
          <a className="button button-nav" href="#prebook">Pre-book <span aria-hidden="true">↗</span></a>
          <button ref={mobileMenuButtonRef} className={`nav-toggle ${mobileMenuOpen ? "is-open" : ""}`} type="button" aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileMenuOpen} aria-controls="mobile-nav" onClick={() => setMobileMenuOpen((open) => !open)}><span /><span /><span /></button>
          <div className={`mobile-nav-panel ${mobileMenuOpen ? "open" : ""}`} id="mobile-nav" hidden={!mobileMenuOpen}>
            {navigationLinks.map((link) => <a key={link.section} className={activeSection === link.section ? "active" : ""} href={link.href} aria-current={activeSection === link.section ? "location" : undefined} onClick={() => setMobileMenuOpen(false)}>{link.label}<span>↗</span></a>)}
            <a className="mobile-nav-cta" href="#prebook" onClick={() => setMobileMenuOpen(false)}>Pre-book now <span>↗</span></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-decor hero-decor-left">✳</div><div className="hero-decor hero-decor-right">✦</div>
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> A cozy adventure by Mosslight Studio</p>
            <h1>Small sprouts.<br /><span>Big wonder.</span></h1>
            <div className="hero-logo"><OfficialArtwork src="logo/game-logo.png" alt="Sprouts and Lands" className="hero-logo-image" fallback={<Logo />} loading="eager" /></div>
            <p className="hero-description">Find your way through a world that grows with every little act of kindness.</p>
            <div className="hero-meta"><span>FREE TO PLAY</span><i /> 24 Feb 2027 <i /> 3:30 PM IST</div>
            <div className="hero-platforms">Coming to Steam &amp; Epic Games Store</div>
            <div className="hero-actions"><a className="button button-primary" href="#about">Explore the game <span>↓</span></a><a className="button button-outline" href="#prebook">Pre-book now <span>↗</span></a></div>
          </div>
          <div className="hero-art-wrap">
            <OfficialArtwork key={promotionalArtwork[promoIndex].src} src={promotionalArtwork[promoIndex].src} alt={promotionalArtwork[promoIndex].alt} className="hero-art pixel" fallback={<Scene kind="meadow" className="hero-art" />} loading="eager" fetchPriority="high" />
            <div className="art-caption">
              <span className="promo-art-title" aria-live="polite">{promotionalArtwork[promoIndex].title}</span>
              <div className="promo-dots" role="group" aria-label="Promotional artwork">
                {promotionalArtwork.map((artwork, index) => <button key={artwork.src} type="button" aria-label={`Show artwork ${index + 1}: ${artwork.title}`} aria-pressed={promoIndex === index} className={promoIndex === index ? "active" : ""} onClick={() => setPromoIndex(index)} />)}
              </div>
            </div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO WANDER</span><span className="scroll-line" /><span>01 — 05</span></div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="section-heading">
            <p className="eyebrow">A gentler kind of adventure</p>
            <h2>Welcome to a world<br />that <em>blooms</em> with you.</h2>
          </div>
          <div className="about-grid">
            <div className="about-art-card"><OfficialArtwork src="environments/environment-01.png" alt="A sunlit meadow with a large tree, winding trails and a stream" className="about-art pixel" fallback={<Scene kind="forest" className="about-art" />} /><div className="little-note"><span>✿</span><span>Take it slow.<br />The good things grow.</span></div></div>
            <div className="about-copy">
              <span className="label-pill">YOUR LITTLE CORNER OF CALM</span>
              <p>Somewhere beyond the old forest path is a quiet land waiting to feel alive again. Here, you’ll plant tiny seeds, follow winding trails, and find the kind of magic that lives in the everyday.</p>
              <p>Bring five very different friends along for the journey. No rush, no wrong turns — just one cozy, single-player adventure, made for taking at your own pace.</p>
              <div className="friend-chips">{characters.map((friend) => <span className="friend-chip" key={friend.name}><i style={{ backgroundColor: friend.color }} />{friend.name}</span>)}</div>
              <a className="text-link" href="#characters">Meet your companions <span>→</span></a>
            </div>
          </div>
        </section>

        <section className="characters-section section-pad" id="characters">
          <div className="section-heading centered">
            <p className="eyebrow">Five friends, one very big world</p>
            <h2>Who will you <em>wander</em> with?</h2>
            <p className="section-intro">Every little friend has a different way of seeing the world. Pick one and say hello.</p>
          </div>
          <div className="character-stage">
            <div className="stage-cloud cloud-one" /><div className="stage-cloud cloud-two" />
            <span className="stage-spark stage-spark-one">✦</span><span className="stage-spark stage-spark-two">✳</span>
            <div className="speech-bubble" aria-live="polite">{reaction || "Psst… there’s a whole world out there!"}</div>
            <button type="button" className="sprite-button" onClick={react} onMouseEnter={() => setReaction("Oh! A new friend!") } onMouseLeave={() => setReaction("")} aria-label={`Say hello to ${selected}`}>
              <PixelSprite key={selected} character={selected} pose={pose} />
            </button>
            <div className="stage-name"><span>YOUR COMPANION</span><h3>{selected}</h3></div>
            <div className="pose-switch" role="group" aria-label={`${selected} character pose`}>
              {["Front", "Side", "Walk"].map((item) => <button key={item} type="button" className={pose === item ? "active" : ""} aria-pressed={pose === item} onClick={() => { setPose(item); setWalking(false); }}>{item}</button>)}
            </div>
          </div>
          <div className="character-bottom">
            <div className="character-selectors">{characters.map((friend) => <button type="button" key={friend.name} className={`character-choice ${selected === friend.name ? "selected" : ""}`} aria-pressed={selected === friend.name} onClick={() => selectCharacter(friend.name)}><span className="choice-dot" style={{ backgroundColor: friend.color }} /><span className="choice-copy"><b>{friend.name}</b><small>{friend.detail}</small></span><span className="choice-arrow" aria-hidden="true">↗</span></button>)}</div>
            <div className="walk-control"><span className="walk-caption">A little wiggle?</span><button type="button" className={`button walk-button ${walking ? "is-walking" : ""}`} onClick={() => { setWalking((value) => !value); if (!walking) setPose("Walk"); }}><span className="walk-icon">▸</span>{walking ? "Stop the walk" : "Toggle walk animation"}</button><p>Click a friend or give them a little wave.</p></div>
          </div>
        </section>

        <section className="features-section section-pad" id="features">
          <div className="section-heading centered">
            <p className="eyebrow">Little things to look forward to</p><h2>Made for <em>slow days.</em></h2>
          </div>
          <div className="feature-grid">{features.map((feature, i) => <article className="feature-card" key={feature.title}><div className={`feature-icon feature-icon-${i}`}><FeatureArt type={feature.icon} /></div><span className="feature-number">0{i + 1}</span><h3>{feature.title}</h3><p>{feature.text}</p><span className="feature-arrow">↗</span></article>)}</div>
        </section>

        <section className="world-section section-pad" id="world">
          <div className="world-heading"><div className="section-heading"><p className="eyebrow">A whole world in little pixels</p><h2>Every path leads<br />somewhere <em>lovely.</em></h2></div><p>Four corners of a growing land, each with its own pace, little surprises, and reasons to stay awhile.</p></div>
          <div className="world-content">
            <div className="environment-list" role="group" aria-label="Explore environments">{environments.map((place, index) => <button key={place.name} type="button" aria-pressed={environment === index} className={`environment-tab ${environment === index ? "active" : ""}`} onClick={() => setEnvironment(index)}><span className="env-index">0{index + 1}</span><span><b>{place.name}</b><small>{place.mood}</small></span><span className="env-arrow" aria-hidden="true">↗</span></button>)}</div>
            <div className="environment-preview" aria-live="polite"><OfficialArtwork key={environments[environment].asset} src={`environments/${environments[environment].asset}`} alt={`${environments[environment].name} environment artwork`} className="environment-art pixel" fallback={<Scene kind={environments[environment].scene} className="environment-art" />} /><div className="environment-caption"><span className="label-pill">{environments[environment].mood}</span><h3>{environments[environment].name}</h3><p>{environments[environment].text}</p></div></div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="gallery-heading"><div className="section-heading"><p className="eyebrow">A peek through the leaves</p><h2>Little moments,<br /><em>kept forever.</em></h2></div><p>Tap a snapshot to take a closer look.<br />There’s always something lovely to find.</p></div>
          <div className="gallery-grid">{gallery.map((item, index) => <button type="button" className={`gallery-card gallery-card-${index + 1}`} key={item.title} onClick={() => setLightbox(index)} aria-label={`Open gameplay screenshot: ${item.title}`}><span className="gallery-frame"><GameplayScreen item={item} /><span className="gallery-open" aria-hidden="true">↗</span></span><span className="gallery-label"><b>0{index + 1}</b>{item.title}</span></button>)}</div>
        </section>

        <section className="release-section section-pad" id="release">
          <div className="release-inner"><div className="release-flower" aria-hidden="true">✿</div><div className="release-copy"><p className="eyebrow">Save a little room in your day</p><h2>Our little world<br />opens <em>soon.</em></h2><p>Join us when the first sprout breaks through. It’s free, it’s cozy, and it’s almost time.</p><a className="button button-cream" href="#prebook">Get a gentle reminder <span>↗</span></a></div><div className="release-details"><div><small>GAME</small><b>Sprouts and Lands</b></div><div><small>GENRE</small><b>Cozy Pixel-Art Adventure</b></div><div><small>GAME MODE</small><b>Single Player</b></div><div><small>RELEASE DATE</small><b>24 February 2027</b></div><div><small>RELEASE TIME</small><b>3:30 PM IST</b></div><div><small>PLATFORMS</small><b>Steam &amp; Epic Games Store</b></div><div><small>PRICE</small><b>Free</b></div></div></div>
        </section>

        <section className="booking-section section-pad" id="prebook">
          <div className="booking-intro"><p className="eyebrow">Your next cozy day, sorted</p><h2>Be there for<br />the <em>first hello.</em></h2><p>Leave your details to save a free pre-booking on this device. No payment, no emails sent — just your little reminder, safe in this browser.</p><div className="booking-stamp"><span>✳</span><b>FREE<br />GAME</b></div></div>
          <div className="booking-card">
            {booking ? <div className="confirmation" role="status"><div className="confirmation-icon">✓</div><span className="label-pill">YOUR SPROUT IS PLANTED</span><h3>You’re on the list, {booking.name.split(" ")[0]}!</h3><p>Your simulated booking is saved in this browser only. No payment or email is involved.</p><div className="booking-id-row"><div className="booking-id-box"><small>YOUR BOOKING ID</small><strong>{booking.id}</strong></div><button className="button button-outline copy-id-button" type="button" onClick={copyBookingId}>Copy ID</button></div><p className="copy-message" aria-live="polite">{copyMessage}</p><p className="confirmation-detail">{booking.platform} · {booking.email}</p><button className="text-link" type="button" onClick={() => setBooking(null)}>Make another booking <span>→</span></button></div> :
              <><div className="booking-card-heading"><span className="step-count">01 / YOUR PRE-BOOKING</span><h3>A little note for later.</h3><p>We’ll keep your booking safe right here in your browser.</p></div>
                <form className="booking-form" onSubmit={submitBooking} noValidate>
                  <label>Full name<input name="fullName" type="text" autoComplete="name" placeholder="How should we call you?" required /></label>
                  <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@somewhere.com" required /></label>
                  <label>Preferred platform<select name="platform" defaultValue="" required><option value="" disabled>Choose your way to play</option><option>Steam</option><option>Epic Games Store</option></select></label>
                  {bookingError && <p className="form-message error" role="alert">{bookingError}</p>}
                  <button className="button button-primary booking-submit" type="submit">Save my free pre-booking <span>↗</span></button>
                  <p className="form-footnote">Simulated pre-booking only. No backend, payment or email. Details stay in this browser.</p>
                </form>
              </>}
          </div>
          <div className="lookup-card"><div><span className="lookup-icon">⌕</span><div><b>Already made a booking?</b><p>Look up your saved details with your booking ID.</p></div></div><form onSubmit={lookupBooking}><label className="visually-hidden" htmlFor="lookup-id">Booking ID</label><input id="lookup-id" value={lookupId} onChange={(event) => setLookupId(event.target.value)} placeholder="e.g. SL-4F8C2A91DE" /><button className="button button-outline" type="submit">Find booking <span>→</span></button></form>{lookupError && <p className="form-message error" role="alert">{lookupError}</p>}{lookupResult && <div className="lookup-result" role="status"><b>{lookupResult.name}</b><span>{lookupResult.email} · {lookupResult.platform}</span><small>Booking ID: {lookupResult.id}</small></div>}</div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main"><a className="footer-brand" href="#home"><Logo small /><span><b>SPROUTS &amp; LANDS</b><small>A little adventure by Mosslight Studio</small></span></a><div className="footer-links"><a href="#about">The game</a><a href="#characters">Friends</a><a href="#features">Features</a><a href="#world">World</a><a href="#gallery">Gallery</a><a href="#prebook">Pre-book</a></div><div className="footer-social"><span>COME SAY HELLO</span><a href="https://instagram.com" aria-label="Instagram placeholder">ig ↗</a><a href="https://x.com" aria-label="X placeholder">x ↗</a></div></div>
        <div className="footer-bottom"><span>© 2026 Mosslight Studio. Made with a little bit of magic.</span><span>FREE TO PLAY <i /> 24 FEB 2027 <i /> STEAM + EPIC <i /> SINGLE PLAYER</span><a href="#home">BACK TO THE TOP ↑</a></div>
      </footer>

      {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightbox-title" tabIndex={-1} onClick={(event) => { if (event.target === event.currentTarget) setLightbox(null); }}><button ref={lightboxCloseRef} type="button" className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close gallery">×</button><button type="button" className="lightbox-nav lightbox-prev" onClick={() => setLightbox((lightbox - 1 + gallery.length) % gallery.length)} aria-label="Previous image">←</button><div className="lightbox-content"><div className="lightbox-image"><GameplayScreen item={gallery[lightbox]} /></div><div className="lightbox-caption"><span>0{lightbox + 1} / 0{gallery.length}</span><b id="lightbox-title">{gallery[lightbox].title}</b></div></div><button type="button" className="lightbox-nav lightbox-next" onClick={() => setLightbox((lightbox + 1) % gallery.length)} aria-label="Next image">→</button></div>}
    </>
  );
}

export default App;
