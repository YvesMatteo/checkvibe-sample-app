import React from 'react';

// FINDING (stored XSS): merchant-supplied HTML is injected without sanitisation.
// React escapes everything else on the page; this one call opts out of that.
export function ProductDescription({ product }) {
  return (
    <div className="product-description">
      <h2>{product.name}</h2>
      <div dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
    </div>
  );
}
