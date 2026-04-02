import React from 'react'

export default async function ProductsPage() {
  const res = await fetch('https://dummyjson.com/products');

  const data = await res.json();

  return (
    <div>
      <h1>{data.products[1].title}</h1>
    </div>
  );
}