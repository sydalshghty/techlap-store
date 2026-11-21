function ProductHeadingSection(props) {
    return (
        <div className="flex justify-between gap-4 mb-6 sm:flex-row sm:items-end heading">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <span className={`w-2.5 h-2.5 rounded-full`} style={{ backgroundColor: `var(${props.color})` }}></span>
                    <h2 className="text-xl font-bold text-[#0F172A]">{props.title}</h2>
                </div>
                <p className="text-[12px] text-[#64748B]">{props.subtitle}</p>
            </div>

            <a href="#" className="group flex items-center gap-1 text-[--maincolor] font-medium text-[14px]">
                {props.viewAll}
                <svg
                    className="w-4 h-4 transition-transform rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </a>
        </div>
    )
}
export default ProductHeadingSection;