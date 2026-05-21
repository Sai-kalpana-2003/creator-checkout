import HeaderBar from "../shared/HeaderBar";
import CheckoutForm from "../sections/CheckoutForm";
import SummaryPanel from "../sections/SummaryPanel";

function PaymentScreen() {
  return (
    <div className="min-h-screen bg-[#f2f2f2]">

      <HeaderBar />

      <div className="w-[1280px] mx-auto pt-[48px]">

        <div className="flex gap-[32px] items-start">

          <CheckoutForm />

          <SummaryPanel />

        </div>

      </div>

    </div>
  );
}

export default PaymentScreen;