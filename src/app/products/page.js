"use client";
export default async function getProducts() {
  const data = await fetch("https://dummyjson.com/products");
  const getproductData = await data.json();
  console.log(getproductData);
  return getproductData;
}
