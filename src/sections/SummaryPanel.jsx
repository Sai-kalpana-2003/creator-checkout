import { FiTag } from "react-icons/fi";
import { HiOutlineWallet } from "react-icons/hi2";
import { IoChevronUpOutline } from "react-icons/io5";

function SummaryPanel() {
  return (
    <div className="w-full xl:w-[420px] bg-white border border-[#e5e7eb] rounded-[20px] p-6">

      <h2 className="text-[28px] font-bold text-[#111827] mb-6">
        Order Summary
      </h2>

      <div className="border border-[#dbe4ff] rounded-[16px] p-5 mb-5">

        <div className="flex items-start justify-between">

          <div>

            <div className="flex items-end gap-1">

              <h3 className="text-[44px] font-bold leading-none">
                ₹4,999
              </h3>

              <span className="text-gray-500 mb-1">
                /month
              </span>

            </div>

            <p className="text-[16px] text-gray-500 mt-3">
              Includes 5,000 credits/mo.
            </p>

          </div>

          <div className="text-right">

            <p className="text-[11px] font-bold tracking-[2px] text-blue-500">
              SELECTED PLAN
            </p>

            <h4 className="text-[20px] font-bold mt-1">
              Startup
            </h4>

          </div>

        </div>

      </div>

      <button className="w-full h-[52px] border border-[#c7d7ff] rounded-full text-blue-500 font-semibold mb-5">
        Upgrade to Growth Plan
      </button>

      <div className="border border-[#e5e7eb] rounded-[16px] p-5 mb-5">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="w-[44px] h-[44px] rounded-full bg-[#f3f6ff] flex items-center justify-center">

              <HiOutlineWallet className="text-[24px] text-blue-500" />

            </div>

            <div>

              <h4 className="font-semibold text-[18px]">
                Wallet Credits
              </h4>

              <p className="text-[14px] text-gray-500">
                ₹500 available
              </p>

            </div>

          </div>

          <button className="border border-[#c7d7ff] text-blue-500 px-4 py-2 rounded-[10px] font-medium">
            Apply
          </button>

        </div>

      </div>

      <div className="border border-[#e5e7eb] rounded-[16px] overflow-hidden mb-6">

        <div className="flex items-center justify-between px-5 py-4 border-b">

          <div className="flex items-center gap-3">

            <FiTag className="text-[20px] text-gray-500" />

            <h4 className="font-semibold text-[18px]">
              Promo Codes
            </h4>

          </div>

          <IoChevronUpOutline className="text-gray-500 text-[20px]" />

        </div>

        <div className="p-5">

          <div className="flex gap-3 mb-4">

            <input
              type="text"
              placeholder="Enter coupon code"
              className="flex-1 h-[52px] border border-[#d1d5db] rounded-[10px] px-4 outline-none"
            />

            <button className="px-5 border border-[#c7d7ff] rounded-[10px] text-blue-500 font-medium">
              Apply
            </button>

          </div>

          <div className="border-2 border-blue-500 rounded-[14px] p-4 mb-3">

            <div className="flex items-center justify-between">

              <div>

                <h4 className="font-bold text-[18px]">
                  WELCOME20
                </h4>

                <p className="text-[14px] text-gray-500 mt-1">
                  20% off on your first month
                </p>

              </div>

              <div className="w-[26px] h-[26px] rounded-full border-[5px] border-blue-500"></div>

            </div>

          </div>

          <div className="border border-[#d1d5db] rounded-[14px] p-4">

            <div className="flex items-center justify-between">

              <div>

                <h4 className="font-bold text-[18px]">
                  ANNUAL50
                </h4>

                <p className="text-[14px] text-gray-500 mt-1">
                  50% off on annual plans
                </p>

              </div>

              <div className="w-[26px] h-[26px] rounded-full border-2 border-gray-400"></div>

            </div>

          </div>

        </div>

      </div>

      <div className="space-y-4 text-[16px]">

        <div className="flex justify-between">

          <span className="text-gray-600">
            Subtotal
          </span>

          <span className="font-semibold">
            ₹14,999.00
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-600">
            Tax (18% GST)
          </span>

          <span className="font-semibold">
            ₹1,079.64
          </span>

        </div>

      </div>

      <div className="border-t mt-6 pt-6">

        <div className="flex justify-between items-center mb-6">

          <div>

            <p className="text-gray-500 text-sm">
              Total due today
            </p>

            <h3 className="text-[30px] font-bold">
              ₹16,078.64
            </h3>

          </div>

        </div>

        <button className="w-full h-[58px] bg-blue-500 text-white rounded-[12px] text-[18px] font-semibold">
          Proceed to Payment
        </button>

      </div>

    </div>
  );
}

export default SummaryPanel;