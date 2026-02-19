import React from "react";
import { cardItems } from "../data/cardItems";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark } from "@fortawesome/free-regular-svg-icons";
import { faBolt } from "@fortawesome/free-solid-svg-icons";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";


const clamp2 = {
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
};

function DiscntLine({
  show = true,
  icon = "▦",
  children,
  iconClass = "bg-gray-100 text-gray-600",
  textClassName = "text-gray-700",
  className = "mt-2 text-[11px] text-gray-500 flex items-center gap-2",
}) {
  if (!show) return null;

  return (
    <div className={className}>
      <span
        className={`inline-flex items-center justify-center w-4 h-4 rounded text-[10px] ${iconClass}`}
      >
        {icon}
      </span>
      <span className={`font-bold ${textClassName}`}>{children}</span>
    </div>
  );
}

function BookmarkBtn({
  className = "absolute right-3 bottom-3 w-7 h-7 text-white flex items-center justify-center",
  iconClassName = "text-[22px] drop-shadow",
}) {
  return (
    <button type="button" aria-label="bookmark" className={className}>
      <FontAwesomeIcon icon={faBookmark} className={iconClassName} />
    </button>
  );
}

function TodayShipLine({ info }) {
  if (!info) return null;

  const days = info.days ?? "평일";
  const cutoff = info.cutoffHour ?? "13시";

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2 text-[12px] font-bold text-purple-600">
        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-purple-100 text-purple-600">
          <FontAwesomeIcon icon={faBolt} className="text-[11px]" />
        </span>
        <span>오늘출발</span>
      </div>

      <div className="mt-1 text-[12px] text-blue-500">
        {days} {cutoff}까지 결제시
      </div>
    </div>
  );
}

const format = (n) => Number(n ?? 0).toLocaleString("ko-KR");

function CollectionCard({item}) {
  return (
    <div className="rounded-md overflow-hidden">
      <div className="relative aspect-square bg-gray-100">
        <img src={item.imgUrl} alt={item.title} className="w-full h-full object-cover" />
        <BookmarkBtn />
      </div>

      <div className="relative px-4 pt-4 pb-28 bg-black/60 p-4">
        <div className="text-[11px] text-gray-200">{item.brand}</div>
        <div className="mt-1 text-[18px] font-bold text-white">
          {item.title}
        </div>
        <div className="mt-2 text-[13px] text-gray-200" style={clamp2}>
          {item.desc}
        </div>

        <button
          className="absolute right-4 bottom-4 w-9 h-9 rounded-full bg-white/20 text-white flex items-center justify-center"
          type="button"
          aria-label="go"
        >
          <FontAwesomeIcon icon={faChevronRight} className="text-[15px]" />
        </button>
      </div>
    </div>
  );
}

function ProductCard({item}) {
  return (
    <div className="overflow-hidden">
      <div className="relative aspect-square bg-gray-100">
        <img src={item.imgUrl} alt={item.title} className="rounded-md w-full h-full object-cover" />

        {item.badge && (
          <span className="absolute top-0 right-3 text-[18px] font-bold px-4 py-1 rounded-b-sm bg-black/90 text-white">
            {item.badge}
          </span>
        )}

        <BookmarkBtn />
      </div>

      <div className="pt-3">
        <div className="text-[11px] text-gray-500">{item.brand}</div>
        <div className="text-[13px] text-gray-900 leading-5" style={clamp2}>
          {item.title}
        </div>
      </div>

      {item.discountRate != null && item.price != null && (
        <div className="text-[20px] flex items-baseline gap-2 pt-1">
          <span className="text-blue-500 font-extrabold">
            {item.discountRate}%
          </span>
          <span className="text-gray-900 font-extrabold">
            {format(item.price)}
          </span>
        </div>
      )}

      {item.rating != null && item.reviewCnt != null && (
        <div className="text-xs text-gray-500 flex items-center gap-1">
          <span className="text-blue-500">★</span>
          <span className="font-bold text-black">{item.rating}</span>
          <span>리뷰 {format(item.reviewCnt)}</span>
        </div>
      )}

      <TodayShipLine info={item.todayShip} />

      <div className="mt-2 flex items-center gap-2">
        <span className="text-[11px] px-2 py-0.75 rounded bg-gray-100 text-gray-600 font-semibold">
          무료배송
        </span>
        <span className="text-[11px] px-2 py-0.75 rounded bg-red-400 text-white font-semibold">
          특가
        </span>
      </div>

      <DiscntLine show={!!item.coupon}>
        최대 {item.coupon}% 쿠폰
      </DiscntLine>
      <DiscntLine show={!!item.card} icon="💳">
        최대 {item.card}% 결제할인
      </DiscntLine>
    </div>
  );
}

function Cards({items = cardItems}) {
  return (
    <>
      <div className="font-bold text-[20px] py-3">추천상품</div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item) =>
          item.type === "collection" ? (
            <CollectionCard key={item.id} item={item} />
          ) : (
            <ProductCard key={item.id} item={item} />
          )
        )}
      </div>
    </>
  );
}

export default Cards;
