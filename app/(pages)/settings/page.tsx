
import PageLayout from "../PageLayout";

export default function Settings() {
  return (
    <PageLayout>
      <div className="py-10 w-full">
        {/* row */}
        <div className="mx-auto w-full max-w-[1070px] px-6">
          {/* section title page title */}
          <h2 className="text-2xl font-bold text-[#032b41] mb-8 text-left border-b border-[#e1e7ea] pb-4 min-[769px]:text-[32px]">
            Settings
          </h2>
          {/* setting content */}
          <div className="flex flex-col items-start gap-2 mb-8 border-b border-[#e1e7ea] pb-6">
            {/* settings subtitle */}
            <h3 className="text-[18px] font-bold text-[#032b41]">
              Your Subcription Plan
            </h3>
            {/* settings text */}
            <p className="text[#032b41]">premium plus</p>
          </div>

          <div className="flex flex-col items-start gap-2 mb-8 border-b border-[#e1e7ea] pb-6">
            {/* settings subtitle */}
            <h3 className="text-[18px] font-bold text-[#032b41]">Email</h3>
            {/* settings text */}
            <p className="text[#032b41]">hanna@gmail.com</p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
