import React from "react";
import { useParams } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import type { IRecipe } from "../../types";

const ProductDetail = () => {
  const { id } = useParams();
  const { data } = useFetch<IRecipe>(`/recipes/${id}`);

  return (
    <div className="bg-[#FAF6F0] min-h-screen py-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-6">
        <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-[#EADAC5]">
          <img
            src={data?.image}
            alt={data?.name}
            className="w-full h-[500px] object-cover"
          />
        </div>

        <div>
          <h1 className="text-4xl font-serif text-[#8B6B4A] mb-4">
            {data?.name}
          </h1>
          <p className="text-[#5B4636] leading-relaxed mb-6">
            {data?.instructions || "No description available."}
          </p>

          <div className="flex items-center gap-6 mb-6">
            <span className="text-2xl font-bold text-[#8B6B4A]">
              ${data?.price || "15.99"}
            </span>
            <span className="text-sm text-[#5B4636]">per serving</span>
          </div>

          <button className="bg-[#8B6B4A] text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-[#745536] transition-all duration-300 shadow-md">
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductDetail);
