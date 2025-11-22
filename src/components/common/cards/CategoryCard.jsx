import React from "react";
import { Title16, Title20 } from "../Titlte";

const CategoryCard = ({ item }) => {
  return (
    <div className=" flex flex-col gap-6 group duration-300">
      <div
        style={{ boxShadow: "0 2px 16px 0 rgba(0, 0, 0, 0.08)" }}
        className=" h-[248px] p-6 flex justify-center items-center border-[1px] border-[#EBECF0] rounded-full aspect-square overflow-hidden"
      >
        <img
          src={item.image}
          alt="category"
          className="  w-[209px] h-[182px] object-cover group-hover:scale-110 duration-300"
        />
      </div>

      <div className=" flex flex-col gap-1 text-center justify-center items-center">
        <Title20>{item.title}</Title20>

        <Title16>{item.total} products</Title16>
      </div>
    </div>
  );
};

export default CategoryCard;
