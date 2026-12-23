import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiChevronLeft, FiChevronRight, FiFilter, FiHeart, FiShoppingCart, FiX } from "react-icons/fi";
import { FaHeart, FaWhatsapp } from "react-icons/fa";

const WHATSAPP = "201000000000"; // ضع رقم المتجر هنا
const PER_PAGE = 9;
const CATEGORIES = ["سماعات وإيربودز", "موبايلات وتابلت", "شاشات وملحقات PC", "لابتوب", "ساعات ذكية"];
const BRANDS = ["سامسونج", "شاومي", "أسوس", "ساوندكور", "لينوفو"];

// [name, price, oldPrice, discount, category index, brand index]
const BASE = [
    ["سماعات أذن لاسلكية ساوندكور R50i NC بخاصية إلغاء الضوضاء ووقت تشغيل 50 ساعة", 1591, 2290, 30, 0, 3],
    ["موبايل سامسونج جالاكسي S25 الترا تقنية الذكاء الاصطناعي، سعة 512 جيجا، رام 12", 72999, 80000, 10, 1, 0],
    ["شاشة ألعاب أسوس روج سويفت OLED مقاس 27 بوصة 240 هرتز زمن استجابة", 68689, 73999, 7, 2, 2],
    ["ساعة ذكية شاومي ريدمي واتش 5 أكتيف شاشة 2 بوصة مقاومة للماء مع مكالمات", 2199, 2750, 20, 4, 1],
    ["لابتوب لينوفو ليجن سليم 5 معالج Ryzen 7 وكرت شاشة RTX 4060 سعة 1 تيرابايت SSD", 54900, 61000, 10, 3, 4],
    ["موبايل شاومي ريدمي نوت 17 برو الجيل الرابع سعة 256 جيجا ورام 8 جيجا", 17199, 19500, 12, 1, 1],
    ["لوحة مفاتيح ميكانيكية للألعاب 75% سويتشات خطية قابلة للتبديل وإضاءة RGB", 3304, 3890, 15, 2, 2],
    ["تابلت سامسونج جالاكسي تاب S9 FE شاشة 10.9 بوصة مع قلم S-Pen وسعة 128 جيجا", 21490, 24999, 14, 1, 0],
    ["سبيكر بلوتوث محمول ساوندكور موشن بوم مقاوم للماء IPX7 بقدرة 30 واط", 2850, 3500, 18, 0, 3],
];
// بيانات تجريبية: 27 منتج. استبدلها ببيانات الـ API
const PRODUCTS = Array.from({ length: 27 }, (_, i) => {
    const [name, price, oldPrice, discount, c, b] = BASE[i % 9];
    return { id: i + 1, name, price, oldPrice, discount, category: CATEGORIES[c], brand: BRANDS[b], inStock: true, image: `/images/p${(i % 9) + 1}.png` };
});

const DEFAULTS = { categories: [], brands: [], min: "", max: "", inStock: true, offers: false };
const fmt = (n) => n.toLocaleString("en-US");
const box = "rounded-xl border border-slate-200 bg-white";

function Filters({ value, onApply }) {
    const [draft, setDraft] = useState(value);
    useEffect(() => setDraft(value), [value]);
    const toggle = (key, item) =>
        setDraft((d) => ({ ...d, [key]: d[key].includes(item) ? d[key].filter((x) => x !== item) : [...d[key], item] }));

    const group = (title, key, items, field) => (
        <fieldset className="py-4 border-b border-slate-200">
            <legend className="mb-2 font-bold">{title}</legend>
            {items.map((item) => (
                <label key={item} className="flex cursor-pointer items-center gap-2 py-1.5 text-sm">
                    <input type="checkbox" className="w-4 h-4 accent-blue-700" checked={draft[key].includes(item)} onChange={() => toggle(key, item)} />
                    <span className="flex-1">{item}</span>
                    <span className="text-xs text-slate-400">({PRODUCTS.filter((p) => p[field] === item).length})</span>
                </label>
            ))}
        </fieldset>
    );

    return (
        <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h2 className="flex items-center gap-2 font-bold"><FiFilter className="text-blue-700" /> تصفية المنتجات</h2>
                <button onClick={() => onApply({ ...DEFAULTS, inStock: false })} className="text-xs text-blue-700 hover:underline">مسح الكل</button>
            </div>
            {group("الفئة", "categories", CATEGORIES, "category")}
            <fieldset className="py-4 border-b border-slate-200">
                <legend className="mb-2 font-bold">نطاق السعر (جنيه)</legend>
                <div className="flex gap-2">
                    {[["min", "من"], ["max", "إلى"]].map(([key, label]) => (
                        <label key={key} className="flex-1 min-w-0 text-xs text-slate-500">
                            {label}
                            <input type="number" min="0" value={draft[key]} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                                className="w-full px-2 py-2 mt-1 text-sm border rounded-lg border-slate-300 text-slate-900" />
                        </label>
                    ))}
                </div>
            </fieldset>
            {group("العلامة التجارية", "brands", BRANDS, "brand")}
            <fieldset className="py-4">
                <legend className="mb-2 font-bold">التوفر والعروض</legend>
                {[["inStock", "متوفر في المخزون فقط"], ["offers", "عروض وخصومات فقط"]].map(([key, label]) => (
                    <label key={key} className="flex items-center gap-2 py-1.5 text-sm">
                        <input type="checkbox" className="w-4 h-4 accent-blue-700" checked={draft[key]} onChange={(e) => setDraft({ ...draft, [key]: e.target.checked })} />
                        {label}
                    </label>
                ))}
            </fieldset>
            <button onClick={() => onApply(draft)} className="w-full rounded-lg bg-blue-700 py-2.5 text-sm font-bold text-white hover:bg-blue-800">تطبيق الفلاتر</button>
        </div>
    );
}

function ProductCard({ product: p, onAdd }) {
    const [liked, setLiked] = useState(false);
    const message = encodeURIComponent(`أريد طلب: ${p.name}`);
    return (
        <article className={`${box} relative flex flex-col p-3`}>
            <span dir="ltr" className="absolute right-3 top-3 rounded-full bg-red-700 px-2.5 py-0.5 text-xs font-bold text-white">-{p.discount}%</span>
            <button onClick={() => setLiked(!liked)} aria-label="إضافة للمفضلة" aria-pressed={liked}
                className="absolute p-2 text-red-700 bg-white border rounded-full left-3 top-3 border-slate-200">
                {liked ? <FaHeart /> : <FiHeart />}
            </button>
            <Link to={`/products/${p.id}`} className="mt-6">
                <img src={p.image} alt={p.name} loading="lazy" className="mx-auto aspect-square w-full max-w-[11rem] object-contain" />
                <h3 className="mt-4 line-clamp-2 min-h-[2.75rem] text-sm font-bold leading-snug">{p.name}</h3>
            </Link>
            <p className="flex flex-wrap items-baseline my-3 gap-x-2">
                <strong>{fmt(p.price)} جنيه</strong>
                <del className="text-xs text-slate-400">{fmt(p.oldPrice)} جنيه</del>
            </p>
            <a href={`https://wa.me/${WHATSAPP}?text=${message}`} target="_blank" rel="noreferrer"
                className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-green-800 py-2.5 text-sm font-bold text-white hover:bg-green-900">
                <FaWhatsapp /> اطلب عبر واتساب
            </a>
            <button onClick={() => onAdd(p)} className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-blue-700 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-50">
                <FiShoppingCart /> أضف للسلة
            </button>
        </article>
    );
}

export default function Shop({ onAddToCart = () => { } }) {
    const [filters, setFilters] = useState(DEFAULTS);
    const [sort, setSort] = useState("best");
    const [open, setOpen] = useState(false);
    const [params, setParams] = useSearchParams();

    const list = PRODUCTS.filter((p) =>
        (!filters.categories.length || filters.categories.includes(p.category)) &&
        (!filters.brands.length || filters.brands.includes(p.brand)) &&
        (!filters.min || p.price >= Number(filters.min)) &&
        (!filters.max || p.price <= Number(filters.max)) &&
        (!filters.inStock || p.inStock) &&
        (!filters.offers || p.discount > 0)
    ).sort((a, b) =>
        sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : sort === "discount" ? b.discount - a.discount : a.id - b.id
    );

    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    const page = Math.min(pages, Math.max(1, Math.floor(Number(params.get("page")) || 1)));
    const start = (page - 1) * PER_PAGE;
    const goTo = (n) => { setParams({ page: String(n) }); window.scrollTo({ top: 0 }); };
    const apply = (next) => { setFilters(next); setOpen(false); setParams({}); };
    const pageBtn = "grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-sm disabled:opacity-30";

    return (
        <main dir="rtl" className="min-h-screen bg-slate-50 font-['Cairo',sans-serif] text-slate-900">
            <div className="px-3 py-4 mx-auto max-w-7xl sm:px-6">
                <nav className="flex gap-2 text-xs text-slate-500">
                    <Link to="/">الرئيسية</Link>‹<Link to="/shop">المتجر</Link>‹<span className="font-bold text-slate-900">جميع المنتجات</span>
                </nav>
                <header className="flex flex-wrap items-baseline my-3 gap-x-3">
                    <h1 className="text-2xl font-extrabold sm:text-3xl">جميع المنتجات</h1>
                    <p className="text-sm text-slate-500">(عرض {list.length ? start + 1 : 0}–{Math.min(start + PER_PAGE, list.length)} من أصل {list.length} منتج)</p>
                </header>

                <div className="flex items-start gap-5">
                    <aside className={`${box} hidden w-60 shrink-0 p-3 lg:block`}>
                        <Filters value={filters} onApply={apply} />
                    </aside>

                    {open && (
                        <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" onClick={() => setOpen(false)}>
                            <aside onClick={(e) => e.stopPropagation()} className="h-full w-80 max-w-[85%] overflow-y-auto bg-white p-4">
                                <button onClick={() => setOpen(false)} aria-label="إغلاق" className="p-1 mb-2 text-xl"><FiX /></button>
                                <Filters value={filters} onApply={apply} />
                            </aside>
                        </div>
                    )}

                    <section className="flex-1 min-w-0">
                        <div className={`${box} mb-4 flex flex-wrap items-center justify-between gap-3 p-3`}>
                            <button onClick={() => setOpen(true)} className="flex items-center gap-2 px-3 py-2 text-sm font-bold text-blue-700 border border-blue-700 rounded-lg lg:hidden">
                                <FiFilter /> الفلاتر
                            </button>
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span className="hidden sm:inline">الفلاتر النشطة:</span>
                                {[...filters.categories.map((v) => ["categories", v]), ...filters.brands.map((v) => ["brands", v]),
                                ...(filters.inStock ? [["inStock", "متوفر في المخزون"]] : []), ...(filters.offers ? [["offers", "عروض فقط"]] : [])].map(([key, label]) => (
                                    <button key={label} onClick={() => apply({ ...filters, [key]: Array.isArray(filters[key]) ? filters[key].filter((x) => x !== label) : false })}
                                        className="flex items-center gap-1 px-3 py-1 font-bold text-blue-800 bg-blue-100 rounded-full">
                                        {label} <FiX />
                                    </button>
                                ))}
                            </div>
                            <label className="flex items-center gap-2 text-xs">
                                ترتيب حسب:
                                <select value={sort} onChange={(e) => { setSort(e.target.value); setParams({}); }} className="px-3 py-2 bg-white border rounded-lg border-slate-300">
                                    <option value="best">الأكثر مبيعاً</option>
                                    <option value="low">السعر: من الأقل</option>
                                    <option value="high">السعر: من الأعلى</option>
                                    <option value="discount">أعلى خصم</option>
                                </select>
                            </label>
                        </div>

                        {list.length ? (
                            <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                                {list.slice(start, start + PER_PAGE).map((p) => <ProductCard key={p.id} product={p} onAdd={onAddToCart} />)}
                            </div>
                        ) : (
                            <p className={`${box} p-10 text-center text-slate-500`}>لا توجد منتجات مطابقة. جرّب تغيير الفلاتر.</p>
                        )}

                        <div className={`${box} mt-4 flex flex-wrap items-center justify-between gap-3 p-3`}>
                            <span className="text-sm text-slate-500">صفحة {page} من {pages}</span>
                            <div className="flex gap-2">
                                <button className={pageBtn} disabled={page === 1} onClick={() => goTo(page - 1)} aria-label="السابق"><FiChevronRight /></button>
                                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                                    <button key={n} onClick={() => goTo(n)} className={`${pageBtn} ${n === page ? "bg-blue-700 text-white" : "bg-white"}`}>{n}</button>
                                ))}
                                <button className={pageBtn} disabled={page === pages} onClick={() => goTo(page + 1)} aria-label="التالي"><FiChevronLeft /></button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}



