import { FiSearch } from "react-icons/fi";

function HeaderBar() {
  return (
    <header className="h-[70px] bg-[#f7f8fb] border-b border-[#e5e7eb] px-[16px] flex items-center justify-between">

      <div className="relative w-[468px]">

        <input
          type="text"
          placeholder="Find influencers to collaborate with"
          className="w-full h-[42px] border border-[#3b82f6] rounded-[8px] px-5 text-[14px] bg-white outline-none"
        />

        <FiSearch className="absolute right-4 top-3 text-gray-500" />

       
      </div>

      <div className="flex items-center gap-[12px]">

        <button className="w-[88px] h-[38px] bg-[#f5a623] text-white text-[14px] font-medium rounded-[6px]">
          Upgrade
        </button>

        <button className="h-[38px] px-[18px] bg-[#2563eb] text-white text-[14px] font-medium rounded-[6px]">
          + Create Campaign
        </button>

        <div className="w-[38px] h-[38px] rounded-full bg-[#d1d5db]"></div>

         <div className="text-[28px]">
          ☰
        </div>

      </div>

    </header>
  );
}

export default HeaderBar;