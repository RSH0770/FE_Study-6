import React from "react";
import OhouLogo from "../asset/OhouLogo";

const buttonStyle =
  "text-lg md:text-md font-bold text-gray-800 hover:text-sky-500 transition-all duration-150 ease-out";

const header = () => {
  return (
    <div className="w-full p-2.5 flex flex-row items-center justify-between px-50">
      <div className="flex flex-row">
        <OhouLogo className="w-28 h-auto mr-10" />
        <div className="flex flex-row gap-15 md:gap-8">
          <button className={buttonStyle}>커뮤니티</button>
          <button className={buttonStyle}>쇼핑</button>
          <button className={buttonStyle}>인테리어/생활</button>
        </div>
      </div>
      <div className="flex flex-row items-center gap-5">
        <div className="flex flex-row items-center gap-2 border-2 border-gray-200 px-5 py-2 rounded-xs cursor-pointer select-none hover:bg-gray-100/30 transition-all duration-150 ease-out">
          <img
            src="https://img.icons8.com/?size=100&id=132&format=png&color=9E9E9E"
            className="w-7 h-7"
          />
          <span className="text-md text-gray-400 pr-30">쇼핑 검색</span>
        </div>
        <div className="cursor-pointer select-none">
          <img
            src="https://img.icons8.com/?size=100&id=vQqRGGet7G87&format=png&color=808080"
            className="w-8 h-8"
          />
        </div>
        <div className="flex items-center divide-x divide-gray-300">
          <button className="text-sm px-2 cursor-pointer select-none">
            로그인
          </button>
          <button className="text-sm px-2 cursor-pointer select-none">
            회원가입
          </button>
          <button className="text-sm px-2 cursor-pointer select-none">
            고객센터
          </button>
        </div>
        <div className="flex flex-row items-center rounded-sm bg-[#00A1FF] px-4 py-2.5 gap-2 hover:bg-[#0d7dbe] transition-all duration-150 ease-out">
          <span className="text-white">글쓰기</span>
          <img
            src="https://img.icons8.com/?size=100&id=39786&format=png&color=FFFFFF"
            className="w-4.5 h-4.5"
          />
        </div>
      </div>
    </div>
  );
};

export default header;
