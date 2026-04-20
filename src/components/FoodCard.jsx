function FoodCard({ product }) {
  return (
    <div className="food-card">
      <h3>{product.product_name || "No Name"}</h3>
      <p>{product.brands || "Unknown"}</p>

      <img
        src={
          product.image_front_small_url ||
          "https://via.placeholder.com/100"
        }
        alt="food"
      />

      <p>Calories: {product.nutriments?.energy_kcal || "N/A"}</p>
      <p>Protein: {product.nutriments?.proteins || "N/A"}</p>
      <p>Fat: {product.nutriments?.fat || "N/A"}</p>
    </div>
  );
}

export default FoodCard;