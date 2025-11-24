import React, { useEffect } from "react";
import Heading from "../../components/Heading";
import { getCatalogProducts } from "../../API/ProductsAPI";

const CatalogProducts = () => {
  useEffect(() => {
    fetchCatalogProducts();
  }, []);

  const fetchCatalogProducts = async () => {
    try {
      const products = await getCatalogProducts();
      console.log("Catalog Products:", products);
    } catch (error) {
      console.error("Failed to fetch catalog products:", error);
    }
  };

  return (
    <div className="catalog-products">
      <Heading text={"Catalog Products"} />
    </div>
  );
};

export default CatalogProducts;
