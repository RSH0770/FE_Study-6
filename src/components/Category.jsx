import React from "react";

const logoItems = [
  { id: "live", label: "라이브특가", icon: "LIVE" },
  { id: "best", label: "BEST", icon: "🏅" },
  { id: "deal", label: "오늘의딜", icon: "⚡" },
  { id: "omart", label: "오마트", icon: "🧺" },
  { id: "delivery", label: "원하는날도착", icon: "🚚" },
  { id: "binary", label: "바이너리샵", icon: "🧩" },
  { id: "pack", label: "패키지할인", icon: "📦" },
  { id: "only", label: "단독상품", icon: "Only" },
  { id: "outlet", label: "오!쇼룸", icon: "🧼" },
  { id: "sale", label: "특가/혜택", icon: "💎" },
];

const Category = () => {
  return (
    <div className="flex justify-between space-x-2 overflow-x-auto">
        {logoItems.map((item) => (
          <button key={item.id} type="button" className="flex flex-col items-center">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gray-100">
              <span className="text-2xl font-extrabold text-gray-700 whitespace-pre-line text-center">
                {item.icon}
              </span>
            </div>
            <span className="mt-2 text-[15px] font-medium text-gray-700">{item.label}</span>
          </button>
        ))}
      </div>
  );
};

export default Category;
