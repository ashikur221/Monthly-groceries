import React, { useState } from "react";
import { Title20, Title48 } from "../common/Titlte";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ProductList from "./ProductList";
import Pagination from "../common/Pagination";


const AllProduct = () => {

  const [page, setPage] = useState(1);
  return (
    <div className=" flex flex-col lg:gap-[60px] sm:gap-8 gap-6 section-padding-x">
      <Title48 className={`font-bold! text-center`}>All Products</Title48>

      <div className=" flex items-center lg:gap-6 gap-2.5 w-full justify-between">
        <Title20 className={`text-[#1F242F]! font-medium`}>
          Showing 1/12 of 1122 result
        </Title20>

        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Default Shorting" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="high-to-low">Default</SelectItem>
              <SelectItem value="high-to-low">
                High Price → Low Price
              </SelectItem>
              <SelectItem value="low-to-high">
                Low Price → High Price
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <ProductList />

      <div className=" flex justify-center items-center w-full">
        <Pagination page={page} setPage={setPage} totalPage={5} />

      </div>
    </div>
  );
};

export default AllProduct;
