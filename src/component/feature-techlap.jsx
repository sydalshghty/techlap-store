import React from "react";

const features = [
    {
        id: 1,
        title: "Fast & Secure Delivery",
        description: "Delivered within 24-48 hours across KSA",
        icon: (
            <svg
                className="w-6 h-6 text-[#0284c7]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                {/* Fast Delivery Truck with speed lines */}
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                <path d="M15 18H9" />
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.24-4.27A1 1 0 0 0 17.76 8H14v10" />
                <circle cx="7" cy="18" r="2" />
                <circle cx="17" cy="18" r="2" />
                <path d="M2 8h3" />
                <path d="M2 12h2" />
            </svg>
        ),
    },
    {
        id: 2,
        title: "Authorized Agency Warranty",
        description: "2-Year Full Hardware Protection",
        icon: (
            <svg
                className="w-6 h-6 text-[#0284c7]"
                fill="currentColor"
                viewBox="0 0 24 24"
            >
                {/* Shield Icon */}
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18l7 3.12v4.7c0 4.67-3.13 9.04-7 10.18-3.87-1.14-7-5.51-7-10.18V6.3l7-3.12z" />
                <path d="M12 3.18v17.82c3.87-1.14 7-5.51 7-10.18V6.3l-7-3.12z" />
            </svg>
        ),
    },
    {
        id: 3,
        title: "14-Day Easy Return",
        description: "Hassle-free replacement policies",
        icon: (
            <svg
                className="w-6 h-6 text-[#0284c7]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                {/* Undo / Return Arrow Icon */}
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
            </svg>
        ),
    },
    {
        id: 4,
        title: "0% Interest Installments",
        description: "Split into 4 with Tabby or Tamara",
        icon: (
            <svg
                className="w-6 h-6 text-[#0284c7]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                {/* Credit Card Icon */}
                <rect width="20" height="14" x="2" y="5" rx="2" />
                <line x1="2" x2="22" y1="10" y2="10" />
                <line x1="6" x2="10" y1="15" y2="15" strokeWidth="2.5" />
            </svg>
        ),
    },
];

export default function FeatureTechlap() {
    return (
        <div className="w-full px-4 py-4 mx-auto max-w-7xl">
            {/* Container */}
            <div className="p-5 bg-white border border-gray-100 shadow-sm rounded-2xl md:p-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-8">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="flex items-center space-x-4 rtl:space-x-reverse"
                        >
                            {/* Icon Badge */}
                            <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[#f0f7ff] flex items-center justify-center">
                                {feature.icon}
                            </div>

                            {/* Text content */}
                            <div className="flex flex-col justify-center">
                                <h4 className="text-[14px] md:text-[15px] font-bold text-gray-900 leading-snug">
                                    {feature.title}
                                </h4>
                                <p className="text-[12px] md:text-[13px] text-gray-500 mt-0.5 leading-normal">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}