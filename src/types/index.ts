export interface IRecipe {
  id: number;
  name: string;
  image: string;
  price: string;
  instructions: string;
}

export interface IResponse {
  recipes: IRecipe[];
  limit: number;
  total: number;
  skip: number;
}
