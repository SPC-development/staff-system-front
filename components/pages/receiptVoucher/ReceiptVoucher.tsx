const ReceiptVoucher = () => {
  return (
    <div
      className="relative bg-white font-sans text-black"
      style={{
        width: '820px',
        height: '432px',
        border: '1px solid #2FB896',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Main container */}
      <div className="h-full flex flex-col">
        {/* Header Section */}
        <div className="border-b border-gray-300 py-4 px-8 text-center">
          <h1 className="text-2xl font-bold mb-2" style={{ color: '#2FB896' }}>
            Receipt Voucher
          </h1>

          {/* Dollar/Snt/No row */}
          <div className="flex justify-between items-center mt-4 px-12">
            <div className="text-center">
              <div className="font-semibold">Dollar</div>
              <div className="border-b border-gray-400 pt-1 w-16 mx-auto">- - -</div>
            </div>

            <div className="text-center">
              <div className="font-semibold">Snt</div>
              <div className="border-b border-gray-400 pt-1 w-16 mx-auto">- - -</div>
            </div>

            <div className="text-center">
              <div className="font-semibold">No.</div>
              <div className="border-b border-gray-400 pt-1 w-16 mx-auto">- - -</div>
            </div>
          </div>
        </div>

        {/* Divider line */}
        <div className="w-full h-0.5 bg-gray-300 my-2"></div>

        {/* Main Content Area */}
        <div className="flex-1 flex">
          {/* Left Column - English */}
          <div className="flex-1 p-6">
            {/* Received From */}
            <div className="mb-6">
              <div className="flex items-baseline mb-3">
                <span className="font-semibold mr-2">Received From Mr./Ms</span>
                <div className="flex-1 border-b border-gray-400">
                  <span className="text-gray-600">____________</span>
                </div>
              </div>

              <div className="mb-3">
                <div className="font-semibold">The Sum Of Dollar/ Shakell</div>
                <div className="border-b border-gray-400 mt-1">
                  <span className="text-gray-600">_________________________</span>
                </div>
              </div>

              <div>
                <div className="font-semibold">Being</div>
                <div className="border-b border-gray-400 mt-1">
                  <span className="text-gray-600">_________________________</span>
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className="space-y-2 mb-8">
              <div className="flex items-baseline">
                <span className="font-semibold">Cash / Cheque No. ______</span>
                <span className="text-sm text-gray-600 mr-2">نقد / شيك رقم</span>
              </div>

              <div className="flex items-baseline">
                <span className="font-semibold">Bank ______</span>
                <span className="text-sm text-gray-600 mr-2">البنك</span>
              </div>

              <div className="flex items-baseline">
                <span className="font-semibold">Date ______</span>
                <span className="text-sm text-gray-600 mr-2">التاريخ</span>
              </div>
            </div>

            {/* Signatures Section */}
            <div className="mt-12">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="font-semibold">المدرس</div>
                  <div className="text-sm text-gray-600">Manager Sign</div>
                  <div className="border-b border-gray-400 mt-2 w-32">
                    <span className="text-gray-500">____________</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">توقيع</div>
                </div>

                <div>
                  <div className="font-semibold">المستلم</div>
                  <div className="text-sm text-gray-600">Received By</div>
                  <div className="border-b border-gray-400 mt-2 w-32">
                    <span className="text-gray-500">____________</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Arabic */}
          <div className="flex-1 p-6 border-r-0 border-l border-gray-300" dir="rtl">
            {/* Arabic Header Section */}
            <div className="mb-6">
              <div className="flex items-baseline mb-3 justify-end">
                <div className="flex-1 border-b border-gray-400 text-left">
                  <span className="text-gray-600">____________</span>
                </div>
                <span className="font-semibold mr-2">وصفنا من السيد/ السادة</span>
              </div>

              <div className="mb-3 text-right">
                <div className="font-semibold">مبلغ وقدره</div>
                <div className="border-b border-gray-400 mt-1">
                  <span className="text-gray-600">_________________________</span>
                </div>
              </div>

              <div className="text-right">
                <div className="font-semibold">وذلك عن</div>
                <div className="border-b border-gray-400 mt-1">
                  <span className="text-gray-600">_________________________</span>
                </div>
              </div>
            </div>

            {/* Payment Details - Arabic */}
            <div className="space-y-2 mb-8 text-right">
              <div className="flex items-baseline justify-end">
                <span className="text-sm text-gray-600 ml-2">Cash / Cheque No.</span>
                <span className="font-semibold">نقد / شيك رقم ______</span>
              </div>

              <div className="flex items-baseline justify-end">
                <span className="text-sm text-gray-600 ml-2">Bank</span>
                <span className="font-semibold">البنك ______</span>
              </div>

              <div className="flex items-baseline justify-end">
                <span className="text-sm text-gray-600 ml-2">Date</span>
                <span className="font-semibold">التاريخ ______</span>
              </div>
            </div>

            {/* Arabic Date & No at bottom right */}
            <div className="absolute bottom-6 left-6">
              <div className="flex items-center gap-6">
                <div>
                  <div className="font-semibold text-sm">التاريخ</div>
                  <div className="border-b border-gray-400 w-20 mt-1">
                    <span className="text-gray-600">______</span>
                  </div>
                </div>

                <div>
                  <div className="font-semibold text-sm">No.</div>
                  <div className="border-b border-gray-400 w-20 mt-1">
                    <span className="text-gray-600">______</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptVoucher;
