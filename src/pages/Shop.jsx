function Shop() {
    return (
        <section className="shop-page">
            <div className="container">
                <header className="mb-4 sm:mb-6">
                    <nav aria-label="breadcrumb" className="mb-1 sm:mb-2">
                        <ol className="flex flex-wrap items-center gap-x-1.5 text-[11px] sm:text-xs text-gray-500">
                            <li>
                                <a href="/" className="transition-colors hover:text-blue-700">الرئيسية</a>
                            </li>
                            <li aria-hidden="true" className="text-gray-400 select-none">‹</li>
                            <li>
                                <a href="/store" className="transition-colors hover:text-blue-700">المتجر</a>
                            </li>
                            <li aria-hidden="true" className="text-gray-400 select-none">‹</li>
                            <li aria-current="page" className="font-bold text-blue-700">جميع المنتجات</li>
                        </ol>
                    </nav>
                    <h1 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl sm:text-2xl lg:text-[28px] font-black leading-snug text-slate-900">
                        جميع المنتجات
                        <span className="text-[11px] sm:text-xs lg:text-sm font-normal text-gray-500">
                            (عرض 1–9 من أصل 27 منتج)
                        </span>
                    </h1>
                </header>
                <div className="contain-shop-page">

                    <button id="openFilters"
                        class="lg:hidden mb-4 flex items-center gap-2 bg-white border border-gray-200 rounded-xl
           px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm active:scale-95 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                            stroke-linejoin="round" class="text-blue-700">
                            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                        </svg>
                        تصفية المنتجات
                    </button>


                    <div id="overlay" class="fixed inset-0 bg-black/50 z-40 hidden lg:hidden"></div>

                    <div class="max-w-[1200px] mx-auto flex items-start gap-5">
                        <aside id="filterPanel"
                            class="fixed inset-y-0 right-0 z-50 w-[85%] max-w-[330px] bg-white p-5 overflow-y-auto
             shadow-2xl transform translate-x-full transition-transform duration-300
             lg:static lg:inset-auto lg:h-auto lg:w-[300px] lg:max-w-none lg:shrink-0
             lg:translate-x-0 lg:transform-none lg:shadow-sm lg:border lg:border-gray-200 lg:rounded-2xl
             lg:sticky lg:top-6">


                            <button id="closeFilters" class="lg:hidden absolute top-4 left-4 bg-gray-100 hover:bg-gray-200
                                      rounded-full w-8 h-8 grid place-items-center text-slate-600 text-lg">✕</button>


                            <div class="flex items-center justify-between border-b border-gray-200 pb-4 mb-5">
                                <h3 class="flex items-center gap-2 text-[15px] font-extrabold text-slate-800">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                                        stroke-linejoin="round" class="text-blue-700">
                                        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                                    </svg>
                                    تصفية المنتجات
                                </h3>
                                <button class="text-blue-600 text-xs font-bold hover:underline">مسح الكل</button>
                            </div>

                            <div class="border-b border-gray-200 pb-4 mb-5">
                                <h4 class="text-sm font-extrabold text-slate-800 mb-2">الفئة</h4>

                                <label class="flex items-center justify-between py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <span class="flex items-center gap-2"><input type="checkbox" /> سماعات وإيربودز</span>
                                    <span class="text-gray-400 text-xs">(6)</span>
                                </label>
                                <label class="flex items-center justify-between py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <span class="flex items-center gap-2"><input type="checkbox" /> موبايلات وتابلت</span>
                                    <span class="text-gray-400 text-xs">(7)</span>
                                </label>
                                <label class="flex items-center justify-between py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <span class="flex items-center gap-2"><input type="checkbox" /> شاشات وملحقات PC</span>
                                    <span class="text-gray-400 text-xs">(6)</span>
                                </label>
                                <label class="flex items-center justify-between py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <span class="flex items-center gap-2"><input type="checkbox" /> لابتوب</span>
                                    <span class="text-gray-400 text-xs">(4)</span>
                                </label>
                                <label class="flex items-center justify-between py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <span class="flex items-center gap-2"><input type="checkbox" /> ساعات ذكية</span>
                                    <span class="text-gray-400 text-xs">(4)</span>
                                </label>
                            </div>


                            <div class="border-b border-gray-200 pb-4 mb-5">
                                <h4 class="text-sm font-extrabold text-slate-800 mb-3">نطاق السعر (جنيه)</h4>
                                <div class="grid grid-cols-2 gap-3">
                                    <div>
                                        <label class="block text-xs text-gray-500 mb-1">من</label>
                                        <input type="number" value="200"
                                            class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white
                     outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all" />
                                    </div>
                                    <div>
                                        <label class="block text-xs text-gray-500 mb-1">إلى</label>
                                        <input type="number" value="75000"
                                            class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white
                     outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all" />
                                    </div>
                                </div>
                            </div>


                            <div class="border-b border-gray-200 pb-4 mb-5">
                                <h4 class="text-sm font-extrabold text-slate-800 mb-2">العلامة التجارية</h4>

                                <label class="flex items-center justify-between py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <span class="flex items-center gap-2"><input type="checkbox" /> سامسونج (Samsung)</span>
                                    <span class="text-gray-400 text-xs">(5)</span>
                                </label>
                                <label class="flex items-center justify-between py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <span class="flex items-center gap-2"><input type="checkbox" /> شاومي (Xiaomi)</span>
                                    <span class="text-gray-400 text-xs">(6)</span>
                                </label>
                                <label class="flex items-center justify-between py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <span class="flex items-center gap-2"><input type="checkbox" /> أسوس (ASUS ROG)</span>
                                    <span class="text-gray-400 text-xs">(5)</span>
                                </label>
                                <label class="flex items-center justify-between py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <span class="flex items-center gap-2"><input type="checkbox" /> ساوندكور (Soundcore)</span>
                                    <span class="text-gray-400 text-xs">(6)</span>
                                </label>
                                <label class="flex items-center justify-between py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <span class="flex items-center gap-2"><input type="checkbox" /> لينوفو (Lenovo)</span>
                                    <span class="text-gray-400 text-xs">(5)</span>
                                </label>
                            </div>


                            <div class="pb-4 mb-4">
                                <h4 class="text-sm font-extrabold text-slate-800 mb-2">التوفر والعروض</h4>
                                <label class="flex items-center gap-2 py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <input type="checkbox" checked /> متوفر في المخزون فقط
                                </label>
                                <label class="flex items-center gap-2 py-1.5 text-[13px] text-slate-600 cursor-pointer hover:text-blue-700 transition-colors">
                                    <input type="checkbox" /> عروض وخصومات فقط
                                </label>
                            </div>


                            <button
                                class="w-full bg-[#0b5fa5] hover:bg-[#084b85] active:scale-[0.98] text-white font-bold
               text-sm py-3 rounded-xl transition-all shadow-lg shadow-blue-900/20">
                                تطبيق الفلتر
                            </button>
                        </aside>
                        <div className="all-products"></div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Shop;

/*

*/