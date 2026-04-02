'use client';

import { useParams, useSearchParams } from 'next/navigation';

export default function ProductDetails() {
  const params = useParams();
  const searchParam = useSearchParams()
  console.log(params, searchParam.get('temp'));

  return (
    <div style={{ color: 'white' }}>
      Product ID: {params.id}
      {/* <p>Search Query Param : {searchParam}</p> */}
    </div>
  );
}