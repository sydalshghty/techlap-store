function ProductHeadingSection(props) {
    return (
        <div className="flex justify-between gap-4m mb-2 sm:flex-row sm:items-end heading">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-[17px]  lg:text-xl font-bold text-[#0F172A] capitalize">{props.title}</h2>
                </div>
            </div>

            <a href="#" className="group flex items-center gap-1 text-[--maincolor] font-medium text-[13px] lg:text-[15px] capitalize">
                {props.viewAll}
            </a>
        </div>
    )
}
export default ProductHeadingSection;