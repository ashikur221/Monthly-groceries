import React from "react";

const AdditionalInfo = () => {
  const attributes = [
    { attribute: "Product Type:", type: "Fresh Fruit" },
    { attribute: "Color:", type: "Bright Red" },
    { attribute: "Origin:", type: "Washington, USA" },
    { attribute: "Supplier:", type: "Fresh Harvest" },
    { attribute: "Barcode:", type: "8564585252616" },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-primaryColor text-white px-6 py-3 rounded-t-lg flex gap-8">
        <div className="font-semibold text-sm w-1/3">Attribute</div>
        <div className="font-semibold text-sm">Type</div>
      </div>

      {/* Table Rows */}
      <div className="border border-primaryColor border-t-0">
        {attributes.map((item, index) => (
          <div
            key={index}
            className={`flex gap-8 px-6 py-4 border-b ${
              index % 2 === 0 ? "bg-white" : "bg-gray-100"
            } ${index === attributes.length - 1 ? "border-b-0" : ""}`}
          >
            <div className="w-1/3 text-gray-800 text-sm font-medium">
              {item.attribute}
            </div>
            <div className="text-gray-700 text-sm">{item.type}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdditionalInfo;
