function CheckoutForm() {
  return (
    <div className="w-[872px] bg-white rounded-[20px] border border-[#e5e7eb] px-[48px] pt-[40px] pb-[32px]">

      <p className="text-[18px] text-gray-500 mb-[36px]">
        ← Back to plans
      </p>

      <h1 className="text-[56px] font-bold text-[#111827] leading-none mb-[40px]">
        Review your details
      </h1>

      <h2 className="text-[36px] font-semibold text-[#4b5563] mb-[36px]">
        Billing Information
      </h2>

      <div className="grid grid-cols-2 gap-x-[24px] gap-y-[28px]">

        <div>
          <label className="text-[20px] font-medium block mb-3">
            Company Name
          </label>

          <input
            placeholder="abhigyan"
            className="w-full h-[64px] border border-[#d1d5db] rounded-[10px] px-5 text-[18px] bg-white outline-none"
          />
        </div>

        <div>
          <label className="text-[20px] font-medium block mb-3">
            Email
          </label>

          <input
            placeholder="abhigyan.pandey@getreelax.com"
            className="w-full h-[64px] border border-[#d1d5db] rounded-[10px] px-5 text-[18px] bg-white outline-none"
          />
        </div>

        <div>
          <label className="text-[20px] font-medium block mb-3">
            GST Number (Optional)
          </label>

          <input
            placeholder="GST Number"
            className="w-full h-[64px] border border-[#d1d5db] rounded-[10px] px-5 text-[18px] bg-white outline-none"
          />
        </div>

        <div>
          <label className="text-[20px] font-medium block mb-3">
            PAN Number (Optional)
          </label>

          <input
            placeholder="PAN Number"
            className="w-full h-[64px] border border-[#d1d5db] rounded-[10px] px-5 text-[18px] bg-white outline-none"
          />
        </div>

        <div>
          <label className="text-[20px] font-medium block mb-3">
            Premise/House no.
          </label>

          <input
            placeholder="Premise/House no."
            className="w-full h-[64px] border border-[#d1d5db] rounded-[10px] px-5 text-[18px] bg-white outline-none"
          />
        </div>

        <div>
          <label className="text-[20px] font-medium block mb-3">
            Street
          </label>

          <input
            placeholder="Street"
            className="w-full h-[64px] border border-[#d1d5db] rounded-[10px] px-5 text-[18px] bg-white outline-none"
          />
        </div>

        <div>
          <label className="text-[20px] font-medium block mb-3">
            State
          </label>

          <input
            placeholder="Select state"
            className="w-full h-[64px] border border-[#d1d5db] rounded-[10px] px-5 text-[18px] bg-white outline-none"
          />
        </div>

        <div>
          <label className="text-[20px] font-medium block mb-3">
            City
          </label>

          <input
            placeholder="Select city"
            className="w-full h-[64px] border border-[#d1d5db] rounded-[10px] px-5 text-[18px] bg-white outline-none"
          />
        </div>

        <div>
          <label className="text-[20px] font-medium block mb-3">
            Country
          </label>

          <input
            placeholder="India"
            className="w-full h-[64px] border border-[#d1d5db] rounded-[10px] px-5 text-[18px] bg-white outline-none"
          />
        </div>

        <div>
          <label className="text-[20px] font-medium block mb-3">
            Pin Code
          </label>

          <input
            placeholder="Pincode"
            className="w-full h-[64px] border border-[#d1d5db] rounded-[10px] px-5 text-[18px] bg-white outline-none"
          />
        </div>

      </div>

      <div className="flex justify-end gap-5 mt-[48px] pt-[32px] border-t border-[#e5e7eb]">

        <button className="w-[120px] h-[64px] border border-[#d1d5db] rounded-[10px] text-[24px] font-semibold">
          Cancel
        </button>

        <button className="w-[180px] h-[64px] bg-blue-500 text-white rounded-[10px] text-[24px] font-semibold">
          Save Details
        </button>

      </div>

    </div>
  );
}

export default CheckoutForm;