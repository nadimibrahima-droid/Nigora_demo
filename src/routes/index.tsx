import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import plov from "@/assets/plov.jpg.asset.json";
import lagman from "@/assets/lagman.jpg.asset.json";
import samsa from "@/assets/samsa.jpg.asset.json";
import shashlik from "@/assets/shashlik.jpg.asset.json";
import manty from "@/assets/manty.jpg.asset.json";
import lepeshka from "@/assets/lepeshka.jpg.asset.json";
import pattern from "@/assets/pattern.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import interiorOne from "@/assets/interior-1.jpg.asset.json";
import interiorTwo from "@/assets/interior-2.jpg.asset.json";
import interiorThree from "@/assets/interior-3.jpg.asset.json";

const GALLERY = [
  { img: interiorOne.url, title: "Зал с изразцовыми арками", cls: "" },
  { img: interiorTwo.url, title: "Уютный уголок", cls: "" },
  { img: interiorThree.url, title: "Зал у окон", cls: "" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Нигора — узбекская кухня в Екатеринбурге" },
      { name: "description", content: "Плов из казана, лагман, самса из тандыра. Ресторан узбекской кухни Нигора, Екатеринбург." },
    ],
  }),
  component: Index,
});

type Dish = { id: string; name: string; img: string; price: number; weight: string; desc: string; tag: string };
const DISHES: Dish[] = [
  { id: "toy", name: "Плов из баранины Той Оши", img: hero.url, price: 2000, weight: "1250 г", tag: "На компанию", desc: "Праздничный свадебный плов из баранины — большое блюдо на всю компанию." },
  { id: "plov", name: "Плов из баранины", img: plov.url, price: 415, weight: "250 г", tag: "Хит", desc: "Классический узбекский плов из баранины, приготовленный в казане." },
  { id: "lagman", name: "Лагман", img: lagman.url, price: 395, weight: "400 г", tag: "Суп", desc: "Узбекская домашняя лапша с поджаркой из мяса говядины и овощей, заправленная крепким бульоном." },
  { id: "samsa", name: "Самса", img: samsa.url, price: 150, weight: "120 г", tag: "Выпечка", desc: "Сочное рубленое мясо говядины в хрустящем слоёном тесте." },
  { id: "shashlik", name: "Люля-кебаб из баранины", img: shashlik.url, price: 495, weight: "140/20/20/30 г", tag: "Мангал", desc: "Баранина на углях, помидоры, огурцы, соус." },
  { id: "manty", name: "Манты", img: manty.url, price: 115, weight: "75 г · 1 шт", tag: "На пару", desc: "Рубленое мясо говядины со специями, завёрнутое в тонкое тесто и приготовленное на пару. Цена за 1 штуку." },
  { id: "lepeshka", name: "Лепёшка", img: lepeshka.url, price: 120, weight: "230 г", tag: "Хлеб", desc: "Горячая узбекская лепёшка — к плову, шурпе и шашлыку." },
];

function Index() {
  const [active, setActive] = useState<Dish | null>(null);
  const [photo, setPhoto] = useState<number | null>(null);
  const [ripples, setRipples] = useState<Record<string, number>>({});

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setActive(null), setPhoto(null));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open = (d: Dish) => {
    setRipples((r) => ({ ...r, [d.id]: Date.now() }));
    setTimeout(() => setActive(d), 250);
  };

  return (
    <div className="pattern-bg min-h-screen font-sans text-lg text-foreground" style={{ ["--pattern-url" as string]: `url(${pattern.url})` }}>
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" className="font-script text-4xl text-gold">Нигора</a>
          <nav className="hidden gap-8 text-sm uppercase tracking-widest sm:flex">
            <a href="#menu" className="hover:text-primary">Меню</a>
            <a href="#gallery" className="hover:text-primary">Галерея</a>
            <a href="#about" className="hover:text-primary">О нас</a>
            <a href="tel:+73433437788" className="hover:text-primary">Контакты</a>
          </nav>
          <a href="#contacts" className="rounded-full bg-linear-to-b from-primary to-primary/70 shadow-lg shadow-primary/20 tracking-wider px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:scale-105">Позвонить</a>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="font-script text-2xl text-primary">Ассалому алейкум!</p>
          <h1 className="mt-3 font-display text-6xl font-light leading-[1.05] tracking-wide text-glow md:text-7xl">
            Настоящая узбекская кухня <span className="text-gold italic">в Екатеринбурге</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Более двадцати лет чайхона «Нигора» в центре Екатеринбурга дарит радость прикосновения к настоящей узбекской кухне.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#menu" className="rounded-full bg-linear-to-b from-primary to-primary/70 shadow-lg shadow-primary/20 tracking-wider px-7 py-3 font-semibold text-primary-foreground transition hover:scale-105">Смотреть меню</a>
            <a href="tel:+73433437788" className="rounded-full border border-primary px-7 py-3 font-semibold text-primary transition hover:bg-primary/10">+7 (343) 343-77-88</a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-t-full border border-primary/50" /><div className="absolute -inset-8 rounded-t-full border border-primary/20" />
          <img src={hero.url} alt="Узбекский дастархан" className="relative aspect-[4/5] w-full rounded-t-full object-cover shadow-2xl" width={1024} height={1280} />
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-6xl px-5 py-16">
        <div className="text-center">
          <p className="font-script text-2xl text-primary">нажмите на блюдо</p>
          <h2 className="font-display text-5xl font-light tracking-wide text-glow md:text-7xl">Наш дастархан</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {DISHES.map((d, i) => (
            <button
              key={d.id}
              onClick={() => open(d)}
              className={`group relative overflow-hidden ornament-frame rounded-t-[999px] rounded-b-xl bg-card text-left shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl active:scale-95 ${i === 0 ? "col-span-2 row-span-2" : ""}`}
            >
              <img src={d.img} alt={d.name} loading="lazy" className="aspect-square h-full w-full object-cover transition duration-700 group-hover:rotate-6 group-hover:scale-110" width={1024} height={1024} />
              <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent" />
              {ripples[d.id] && (
                <span key={ripples[d.id]} className="animate-ripple pointer-events-none absolute left-1/2 top-1/2 -ml-[50%] -mt-[50%] aspect-square w-full rounded-full bg-linear-to-b from-primary to-primary/70 shadow-lg shadow-primary/20 tracking-wider/50" />
              )}
              <span className="absolute left-1/2 top-[38%] -translate-x-1/2 opacity-0 transition group-hover:opacity-100 rounded-full border border-primary/60 bg-background/70 backdrop-blur-sm uppercase tracking-widest px-3 py-1 text-xs font-semibold text-accent-foreground">{d.tag}</span>
              <div className="absolute bottom-0 p-4">
                <h3 className={`font-display font-normal tracking-wide text-glow ${i === 0 ? "text-4xl" : "text-xl"}`}>{d.name}</h3>
                <p className="text-gold">{d.price} ₽</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section id="gallery" className="mx-auto max-w-6xl px-5 py-16">
        <div className="text-center">
          <p className="font-script text-2xl text-primary">атмосфера чайханы</p>
          <h2 className="font-display text-5xl font-light tracking-wide text-glow md:text-7xl">Галерея</h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {GALLERY.map((g, i) => (
            <button key={g.title} onClick={() => setPhoto(i)} className={`group relative aspect-[3/2] overflow-hidden ornament-frame rounded-xl ${g.cls}`}>
              <img src={g.img} alt={g.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />
              <span className="absolute bottom-3 left-4 font-display text-xl tracking-wide text-glow">{g.title}</span>
            </button>
          ))}
        </div>
      </section>

      <section id="about" className="border-y border-primary/30 bg-background/60 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 text-center md:grid-cols-3">
          {[["20+", "лет в центре города"], ["Е1", "Народная премия: национальная кухня года"], ["12–24", "ежедневно, без выходных"]].map(([n, t]) => (
            <div key={t}>
              <div className="font-display text-7xl font-light text-gold">{n}</div>
              <div className="mt-2 uppercase tracking-widest text-muted-foreground">{t}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="contacts" className="mx-auto max-w-6xl px-5 py-16 text-center">
        <h2 className="font-display text-4xl font-light">Ждём в гости</h2>
        <p className="mt-4 text-lg text-muted-foreground">Екатеринбург, ул. Куйбышева, 47 · ежедневно с 12:00 до 24:00</p>
        <p className="mt-3 text-muted-foreground">Работаем в режиме живой очереди — столики не бронируются. Приезжайте!</p>
        <a href="https://yandex.ru/maps/?text=Екатеринбург, улица Куйбышева, 47" target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-full bg-linear-to-b from-primary to-primary/70 shadow-lg shadow-primary/20 tracking-wider px-8 py-3 font-semibold text-primary-foreground transition hover:scale-105">Как добраться</a>
        <p className="mt-12 font-script text-2xl text-primary">Нигора · узбекская кухня</p>
      </section>

      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 backdrop-blur-sm" onClick={() => setActive(null)} role="dialog" aria-label={active.name}>
          <div className="relative grid max-w-3xl gap-6 ornament-frame rounded-2xl bg-popover p-6 md:grid-cols-2" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActive(null)} aria-label="Закрыть" className="absolute right-3 top-3 z-10 h-9 w-9 rounded-full bg-muted text-xl">×</button>
            <div className="relative">
              {[0, 1, 2].map((s) => (
                <span key={s} className="animate-steam absolute -top-2 h-16 w-6 rounded-full bg-foreground/20 blur-md" style={{ left: `${35 + s * 15}%`, animationDelay: `${s * 0.6}s` }} />
              ))}
              <img key={active.id} src={active.img} alt={active.name} className="animate-dish-pop aspect-square w-full rounded-full object-cover shadow-2xl ring-4 ring-primary/50" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-script text-xl text-primary">{active.tag}</span>
              <h3 className="font-display text-4xl font-light">{active.name}</h3>
              <p className="mt-4 text-muted-foreground">{active.desc}</p>
              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-display text-3xl text-primary">{active.price} ₽</span>
                <span className="text-muted-foreground">{active.weight}</span>
              </div>
              <a href="tel:+73433437788" className="mt-6 rounded-full bg-linear-to-b from-primary to-primary/70 shadow-lg shadow-primary/20 tracking-wider px-6 py-3 text-center font-semibold text-primary-foreground transition hover:scale-105">Заказать</a>
            </div>
          </div>
        </div>
      )}
      {photo !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm" onClick={() => setPhoto(null)} role="dialog" aria-label={GALLERY[photo]!.title}>
          <button onClick={() => setPhoto(null)} aria-label="Закрыть" className="absolute right-4 top-4 h-10 w-10 rounded-full bg-muted text-2xl">×</button>
          <button onClick={(e) => { e.stopPropagation(); setPhoto((photo + GALLERY.length - 1) % GALLERY.length); }} aria-label="Назад" className="absolute left-4 h-12 w-12 rounded-full border border-primary/60 bg-background/70 text-2xl text-primary">‹</button>
          <figure className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img key={photo} src={GALLERY[photo]!.img} alt={GALLERY[photo]!.title} className="animate-dish-pop max-h-[80vh] w-auto rounded-xl ornament-frame object-contain" />
            <figcaption className="mt-4 text-center font-display text-2xl text-gold">{GALLERY[photo]!.title}</figcaption>
          </figure>
          <button onClick={(e) => { e.stopPropagation(); setPhoto((photo + 1) % GALLERY.length); }} aria-label="Вперёд" className="absolute right-4 h-12 w-12 rounded-full border border-primary/60 bg-background/70 text-2xl text-primary">›</button>
        </div>
      )}
    </div>
  );
}
