import React from "react";
import LeafText from "./LeafText";
import { Title18, Title48 } from "./Titlte";

const HeadingSection = ({ title, text, labal }) => {
  return (
    <div className=" max-w-[803px] mx-auto flex flex-col justify-center items-center text-center gap-3">
      <LeafText text={labal} />
      <div className=" flex flex-col text-center gap-6">
        <Title48>{title}</Title48>
        <Title18>
          Discover fresh food, home care, and everyday items — all ready for
          your monthly delivery.
        </Title18>
      </div>
    </div>
  );
};

export default HeadingSection;
