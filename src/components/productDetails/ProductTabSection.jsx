import React, { useState } from "react";
import ProductDescription from "./ProductDescription";
import AdditionalInfo from "./AdditionalInfo";
import ProducrReviews from "./ProducrReviews";

const ProductTabSection = () => {
  const [activeTab, setActiveTab] = useState("description");

  const tabs = [
    { id: "description", label: "Description" },
    { id: "additional", label: "Additional Information" },
    { id: "reviews", label: "Reviews" },
  ];

  return (
    <div className="w-full  bg-white">
      {/* Tab Navigation */}
      <div className="flex md:justify-center md:items-center items-start flex-wrap border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`lg:px-6 px-4 py-3 xlg:text-[24px] md:text-lg text-base font-semibold transition-colors ${
              activeTab === tab.id
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "description" && <ProductDescription />}

        {activeTab === "additional" && <AdditionalInfo />}

        {activeTab === "reviews" && <ProducrReviews />}
      </div>
    </div>
  );
};

export default ProductTabSection;
