import FoodCard from "./FoodCard";

function FoodList({ products }) {
  return (
    <div className="food-list">
      {products.map((item, index) => (
        <FoodCard key={index} product={item} />
      ))}
    </div>
  );
}

export default FoodList;