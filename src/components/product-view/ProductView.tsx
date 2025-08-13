import { memo, type FC } from "react";
import type { IRecipe } from "../../types";
import { useNavigate } from "react-router-dom";

interface Props {
  name: string;
  gridCol?: string;
  data: IRecipe[] | undefined;
}

const ProductView: FC<Props> = ({ name, data }) => {
  const wrapperClass = `grid grid-cols-5 gap-6`;
  const navigate = useNavigate();

  return (
    <div className="container mx-auto">
      <h2 className="text-2xl font-serif text-[#8B6B4A] my-6 border-b border-[#D4AF37] pb-2">
        {name}
      </h2>
      <div className={wrapperClass}>
        {data?.map((recipe: IRecipe) => (
          <div
            key={recipe.id}
            className="bg-[#FAF6F0] rounded-xl overflow-hidden shadow-md border border-[#EADAC5] hover:shadow-xl transition-shadow duration-300"
          >
            <div className="overflow-hidden cursor-pointer">
              <img
                onClick={() => navigate(`/recipe/${recipe.id}`)}
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-4">
              <h3
                className="line-clamp-1 text-[#5B4636] font-medium text-lg hover:text-[#8B6B4A] transition-colors duration-300"
                title={recipe.name}
              >
                {recipe.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(ProductView);
