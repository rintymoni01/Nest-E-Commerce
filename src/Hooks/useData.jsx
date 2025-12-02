import { useEffect, useState } from "react";

const useData = () => {
  const [categories, setCategories] = useState([]);   // categorys → categories
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/category.json")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Category Error:", err));
  }, []);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Products Error:", err));
  }, []);

  return { categories, products };  // return name match fix
};

export default useData;
