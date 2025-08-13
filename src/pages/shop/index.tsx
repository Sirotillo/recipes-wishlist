import { memo } from "react";
import ProductView from "../../components/product-view/ProductView";
import { useFetch } from "../../hooks/useFetch";
import type { IResponse } from "../../types";
import { useSearchParams } from "react-router-dom";

const Shop = () => {
  const limit = 10;
  const [params, setParams] = useSearchParams();

  const skip = Number(params.get("skip")) || 1;
  const category = params.get("category") || "";

  const { data, loading } = useFetch<IResponse>(
    `/recipes/${category ? `tag/${category}` : ""}`,
    {
      limit,
      skip: (skip - 1) * limit,
    }
  );
  const { data: categories } = useFetch<string[]>("/recipes/tags");

  const handlePaginate = (inx: number) => {
    if (inx === 0) {
      params.delete("skip");
    } else {
      params.set("skip", (inx + 1).toString());
    }
    setParams(params);
  };

  const handleCategory = (item: string) => {
    params.set("category", item);
    params.delete("skip");
    setParams(params);
  };

  return (
    <div className="bg-[#FAF6F0] min-h-screen py-6">
      <div className="container mx-auto flex gap-4 py-4 overflow-x-auto scrollbar-hide">
        <div
          onClick={() => handleCategory("")}
          className={`px-6 py-2 rounded-full text-nowrap select-none cursor-pointer border transition-all duration-300 
            ${
              category === ""
                ? "bg-[#8B6B4A] text-white border-[#8B6B4A]"
                : "bg-white text-[#5B4636] border-[#EADAC5] hover:bg-[#f2e6d8]"
            }`}
        >
          All
        </div>
        {categories?.map((item: string, index: number) => (
          <div
            onClick={() => handleCategory(item)}
            key={index}
            className={`px-6 py-2 rounded-full text-nowrap select-none cursor-pointer border transition-all duration-300
              ${
                category === item
                  ? "bg-[#8B6B4A] text-white border-[#8B6B4A]"
                  : "bg-white text-[#5B4636] border-[#EADAC5] hover:bg-[#f2e6d8]"
              }`}
          >
            {item}
          </div>
        ))}
      </div>

      <ProductView
        data={data?.recipes}
        name="Our Delicious Recipes"
        gridCol={"4"}
      />

      {loading && (
        <p className="text-center text-[#5B4636] mt-4">Chargement...</p>
      )}

      <div className="text-center my-6 flex justify-center gap-2">
        <button className="border border-[#EADAC5] px-3 py-1 rounded-full bg-white hover:bg-[#f2e6d8] transition">
          &#10094;
        </button>
        {Array(Math.ceil((data?.total || 0) / limit))
          .fill("")
          .map((_, inx: number) => (
            <button
              key={inx}
              onClick={() => handlePaginate(inx)}
              className={`px-4 py-1 rounded-full border transition-all duration-300
                ${
                  skip === inx + 1
                    ? "bg-[#8B6B4A] text-white border-[#8B6B4A]"
                    : "bg-white text-[#5B4636] border-[#EADAC5] hover:bg-[#f2e6d8]"
                }`}
            >
              {inx + 1}
            </button>
          ))}
        <button className="border border-[#EADAC5] px-3 py-1 rounded-full bg-white hover:bg-[#f2e6d8] transition">
          &#10095;
        </button>
      </div>
    </div>
  );
};

export default memo(Shop);
