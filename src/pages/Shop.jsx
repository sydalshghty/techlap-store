import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight, FiFilter, FiHeart, FiShoppingCart, FiX } from "react-icons/fi";
import { FaHeart, FaWhatsapp } from "react-icons/fa";
import { allProducts } from "../data/all-products";
import FilterIcon from "../assets/filter-icon.svg";
import Footer from "../component/footer";
const WHATSAPP = "201000000000"; 
const PER_PAGE = 9;
const CATEGORY_HREF = {
    "head-phones": "headphones",
    "mobile-phones": "mobiles",
    watches: "wearables",
    tablet: "tablets",
    speaker: "speakers",
};

function useCategories() {
    const { t } = useTranslation();
    const categories = t("categories", { returnObjects: true });
    return Array.isArray(categories) ? categories : [];
}

const BRAND_NAMES = [
    "Samsung", "Xiaomi", "Apple", "HONOR", "Lenovo", "HP", "MSI", "ASUS", "BenQ", "LG",
    "Anker", "Soundcore", "Oraimo", "JBL", "Joyroom", "Redragon", "DOOGEE", "Sonix", "HIKSEMI",
];
const OTHER = "أخرى";
const brandOf = (p) =>
    p.brand ?? BRAND_NAMES.find((b) => new RegExp(`^${b}\\b`, "i").test(p.title.en)) ?? OTHER;

const toNumber = (value) => Number(String(value).replace(/,/g, "")) || 0;

const PRODUCTS = allProducts.map((p) => ({
    id: p.id,
    name: p.title.ar,
    image: p.image,
    price: toNumber(p.price),
    oldPrice: toNumber(p.oldPrice),
    discount: parseFloat(p.badge?.en) || 0,
    category: CATEGORY_HREF[p.category] ?? p.category,
    brand: brandOf(p),
    original: p, // ده اللي بيروح للسلة
}));

const BRANDS = [...new Set(PRODUCTS.map((p) => p.brand))].sort((a, b) =>
    a === OTHER ? 1 : b === OTHER ? -1 : a.localeCompare(b)
);

const EMPTY = { categories: [], brands: [], min: "", max: "" };
const fmt = (n) => n.toLocaleString("en-US");
const box = "rounded-xl border border-slate-200 bg-white";

function Filters({ value, onApply }) {
    const { t } = useTranslation();
    const categories = useCategories();
    const [draft, setDraft] = useState(value);
    const key = JSON.stringify(value);
    useEffect(() => setDraft(JSON.parse(key)), [key]);

    const toggle = (field, item) =>
        setDraft((d) => ({
            ...d,
            [field]: d[field].includes(item) ? d[field].filter((x) => x !== item) : [...d[field], item],
        }));
    const inCategories = PRODUCTS.filter((p) => !draft.categories.length || draft.categories.includes(p.category));
    const brands = BRANDS.filter((b) => draft.brands.includes(b) || inCategories.some((p) => p.brand === b));

    const row = (field, item, label, count, img) => (
        <label key={item} className="flex cursor-pointer items-center gap-2 py-1.5 text-sm">
            <input type="checkbox" className="w-4 h-4 accent-blue-700" checked={draft[field].includes(item)} onChange={() => toggle(field, item)} />
            <span className="flex-1">{label}</span>
            <span className="text-xs text-slate-400">({count})</span>
        </label>
    );

    return (
        <div className="border-[--stroke-color] flex flex-col gap-4">
            <div className="header-filter flex items-center justify-between pb-2 border-b border-[--stroke-color]">
                <h2 className="flex items-center gap-2 text-[16px] text-[--span-color-1] font-bold">
                <img src={FilterIcon} alt="filter-icon"/>
                {t("filter_products_title")}
                </h2>
                <button onClick={() => onApply(EMPTY)} className="text-xs font-semibold text-[--maincolor] hover:underline">{t("delete-btn")}</button>
            </div>
            <fieldset className="categories-list pb-2  border-b border-[--stroke-color]">
                <legend className="pb-1 text-[14px] text-[--span-color-1]  font-bold capitalize">{t("categories-title")}</legend>
                {categories.map((c) =>
                    row("categories", c.href, c.name, PRODUCTS.filter((p) => p.category === c.href).length, c.img))}
            </fieldset>
            <fieldset className="prices-col pb-2 border-b border-[--stroke-color]">
                <legend className="pb-1 text-[14px] text-[--span-color-1] font-bold">{t("price-range")}</legend>
                <div className="flex gap-2 pb-4">
                    {[["min", t("from")], ["max", t("to")]].map(([field, label]) => (
                        <label key={field} className="flex-1 min-w-0 text-xs text-[#404752]">
                            {label}
                            <input type="number" min="0" value={draft[field]} onChange={(e) => setDraft({ ...draft, [field]: e.target.value })}
                                className="w-full px-2 py-1 mt-1 text-sm border rounded-lg border-[--stroke-color] bg-[#F9F9FF] text-[--span-color-1] outline-none" />
                        </label>
                    ))}
                </div>
            </fieldset>
            <fieldset className="brands-list pb-2">
                <legend className="pb-1 text-[14px] text-[--span-color-1]  font-bold capitalize">{t("brands-title")}</legend>
                {brands.map((b) => row("brands", b, b, inCategories.filter((p) => p.brand === b).length))}
            </fieldset>
            <button onClick={() => onApply(draft)} className="filter-btn w-full rounded-lg bg-[#005EA3] pl-4 pr-4 pt-2 pb-2 text-[14px] font-semibold text-[#fff]">{t("filter-btn")}</button>
        </div>
    );
}

function ProductCard({ product: p, onAdd }) {
    const [liked, setLiked] = useState(false);
    const message = encodeURIComponent(`أريد طلب: ${p.name}\nالسعر: ${fmt(p.price)} جنيه`);
    return (
        <>
        <article className={`${box} relative flex flex-col p-3`}>
            {p.discount > 0 && (
                <span dir="ltr" className="absolute right-3 top-3 rounded-full bg-red-700 px-2.5 py-0.5 text-xs font-bold text-white">-{p.discount}%</span>
            )}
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
                {p.oldPrice > p.price && <del className="text-xs text-slate-400">{fmt(p.oldPrice)} جنيه</del>}
            </p>
            <a href={`https://wa.me/${WHATSAPP}?text=${message}`} target="_blank" rel="noreferrer"
                className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-green-800 py-2.5 text-sm font-bold text-white hover:bg-green-900">
                <FaWhatsapp /> اطلب عبر واتساب
            </a>
            <button onClick={() => onAdd(p.original)} className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-blue-700 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-50">
                <FiShoppingCart /> أضف للسلة
            </button>
        </article>
        </>
    );
}

export default function Shop({ onAddToCart = () => { } }) {
    const {t,i18n} = useTranslation();
    const language = i18n.resolvedLanguage;

    const [others, setOthers] = useState({ brands: [], min: "", max: "" });
    const [sort, setSort] = useState("discount");
    const [open, setOpen] = useState(false);
    const [params, setParams] = useSearchParams();
    const categories = useCategories();
    const categoryLabel = (href) => categories.find((c) => c.href === href)?.name ?? href;

    const filters = { ...others, categories: params.getAll("category") };

    const list = PRODUCTS.filter((p) =>
        (!filters.categories.length || filters.categories.includes(p.category)) &&
        (!filters.brands.length || filters.brands.includes(p.brand)) &&
        (!filters.min || p.price >= Number(filters.min)) &&
        (!filters.max || p.price <= Number(filters.max))
    ).sort((a, b) =>
        sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : sort === "discount" ? b.discount - a.discount : a.id - b.id
    );

    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    const page = Math.min(pages, Math.max(1, Math.floor(Number(params.get("page")) || 1)));
    const start = (page - 1) * PER_PAGE;

    const setPage = (n) => {
        const next = new URLSearchParams(params);
        if (n > 1) next.set("page", String(n));
        else next.delete("page");
        setParams(next);
    };
    const goTo = (n) => { setPage(n); window.scrollTo({ top: 0 }); };
    const apply = ({ categories, ...rest }) => {
        setOthers(rest);
        setOpen(false);
        setParams(categories.map((c) => ["category", c]));
    };

    const chips = [
        ...filters.categories.map((v) => ["categories", v, categoryLabel(v)]),
        ...filters.brands.map((v) => ["brands", v, v]),
    ];
    /*const title = filters.categories.length === 1 ? categoryLabel(filters.categories[0]) : "جميع المنتجات";*/
    const pageBtn = "grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-sm disabled:opacity-30";

    return (
        <>
            <section dir={language === 'en' ? 'ltr' : 'rtl'} className="pt-6 pb-6 bg-[--bg-page]">
                <div className="container">
                    <nav className="flex gap-2 items-center">
                        <Link to="/" className="text-[14px] capitalize text-[--link-color] hover:text-[--maincolor]">{t("home_btn")}</Link>
                            {language === 'ar' ? 
                                <FaChevronLeft size={10} className="text-[#404752]"/>
                                :
                                <FaChevronRight size={10} className="text-[#404752]"/>
                            }
                        <Link to="/shop" className="text-[14px] capitalize text-[--link-color] hover:text-[--maincolor]">{t("shop_btn")}</Link>
                            {language === 'ar' ? 
                                <FaChevronLeft size={10} className="text-[#404752]"/>
                                :
                                <FaChevronRight size={10} className="text-[#404752]"/>
                            }
                        <span className="text-[14px] text-[--span-color-1] font-semibold capitalize">{t("all-products-title")}</span>
                    </nav>
                    <header className="flex flex-wrap items-baseline pt-2 pb-6 gap-2">
                        <h1 className="text-xl font-bold sm:text-[28px] text-[--span-color-1] capitalize">{t("all-products-title")}</h1>
                        <p className="text-sm text-slate-500">({t("show")} {list.length ? start + 1 : 0}–{Math.min(start + PER_PAGE, list.length)} {t("of")} {list.length} {t("products")})</p>
                    </header>
                    <div className="flex items-start gap-6">
                        <aside className={`${box} hidden w-[290px] p-4 rounded-xl shrink-0  lg:block border-[--stroke-color]`}>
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
                            <div className={`${box} col-top-sort mb-4 flex flex-wrap items-center justify-between gap-3 h-[50px] pl-4 pr-4 border-[--stroke-color]`}>
                                <button onClick={() => setOpen(true)} className="flex items-center gap-2 px-3 py-2 text-sm font-bold text-[--maincolor] border border-[--maincolor] rounded-lg lg:hidden">
                                    <FiFilter /> الفلاتر
                                </button>
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                    {chips.map(([field, v, label]) => (
                                        <button key={`${field}-${v}`} onClick={() => apply({ ...filters, [field]: filters[field].filter((x) => x !== v) })}
                                            className="flex items-center gap-1 px-3 py-1 font-bold text-blue-800 bg-blue-100 rounded-full">
                                            {label} <FiX />
                                        </button>
                                    ))}
                                </div>
                                <label className="flex items-center gap-2 text-xs font-semibold text-[--link-color">
                                   {`${t("sort-by")}:`}
                                    <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} 
                                    className="pt-1 pb-1 pl-6 pr-2 cursor-pointer outline-none bg-[#F9F9FF] border rounded-lg border-[--stroke-color]">
                                        <option value="default" className="cursor-pointer text-[14px] text-[--span-color-1]">{t("default-sorting")}</option>
                                        <option value="low" className="cursor-pointer text-[14px] text-[--span-color-1]">{t("price-low")}</option>
                                        <option value="high" className="cursor-pointer text-[14px] text-[--span-color-1]">{t("price-high")}</option>
                                        <option value="discount" className="cursor-pointer text-[14px] text-[--span-color-1]">{t("high-discount")}</option>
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

                            <div className={`${box} col-pagination mt-4 flex flex-wrap items-center justify-between gap-3 p-3`}>
                                <span className="text-sm text-slate-500">صفحة {page} من {pages}</span>
                                <div className="flex flex-wrap gap-2">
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
            </section>
            <Footer/>
        </>
    );
}



