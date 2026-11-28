import FreedeliveryIcon from "../assets/fastdelivery-icon.svg";
import AuthorizedIcon from "../assets/authorized-icon.svg";
import ReturnIcon from "../assets/return-icon (2).svg";
import PaymantIcon from "../assets/paymant-icon (2).svg";
import { useTranslation } from "react-i18next";
const features = [
    {
        id: 1,
        title_en: "Fast & Secure Delivery",
        title_ar: "شحن فوري وآمن",
        description_en: "Delivered within 24-48 hours across KSA",
        description_ar: "توصيل خلال 24-48 ساعة لكافة المدن",
        icon: FreedeliveryIcon
    },
    {
        id: 2,
        title_en: "Authorized Agency Warranty",
        title_ar: "ضمان وكيل محلي معتمد",
        description_en: "2-Year Full Hardware Protection",
        description_ar: "ضمان لمدة سنتين كاملتين ضد العيوب",
        icon: AuthorizedIcon
    },
    {
        id: 3,
        title_en: "14-Day Easy Return",
        title_ar: "استرجاع سهل خلال 14 يوماً",
        description_en: "Hassle-free replacement policies",
        description_ar: "سياسة استرجاع واستبدال سلسة",
        icon: ReturnIcon,
    },
    {
        id: 4,
        title_en: "0% Interest Installments",
        title_ar: "دفع إلكتروني وتقسيط",
        description_en: "Split into 4 with Tabby or Tamara",
        description_ar: "مدى، فيزا، تابي، تمارا بدون فوائد",
        icon: PaymantIcon
    },
];
export default function FeatureTechlap() {
    const { i18n } = useTranslation();
    const language = i18n.resolvedLanguage;

    return (
        <div className="w-full pt-5 pb-5">
            <div className="container pt-4 pb-4 bg-white border border-gray-100">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="flex items-center space-x-4 rtl:space-x-reverse"
                        >
                            {/* Icon Badge */}
                            <div className="flex-shrink-0 w-12 h-12  rounded-xl bg-[--bg-icon] flex items-center justify-center">
                                <img src={feature.icon} alt="feature-icon" fetchPriority="high" loading="eager" />
                            </div>

                            {/* Text content */}
                            {language === 'en' ?
                                <div className="flex flex-col justify-center">
                                    <h4 className="text-[14px] font-bold text-[--bgheader]">
                                        {feature.title_en}
                                    </h4>
                                    <p className="text-[11px]  text-[--text-color-2] mt-0.5 leading-normal">
                                        {feature.description_en}
                                    </p>
                                </div>
                                :
                                <div className="flex flex-col justify-center">
                                    <h4 className="text-[14px] font-bold text-[--bgheader]">
                                        {feature.title_ar}
                                    </h4>
                                    <p className="text-[11px]  text-[--text-color-2] mt-0.5 leading-normal">
                                        {feature.description_ar}
                                    </p>
                                </div>
                            }
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}