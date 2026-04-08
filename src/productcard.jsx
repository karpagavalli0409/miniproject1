import React from "react";

function ProductCard({ title, price, instock }) {
    return(
        <div>
            <h2>{title}</h2>
            <p>Price: ${price}</p>
            <p>{instock ? "inStock" : "Out of stock" }</p>
        </div>
    );
}

export default ProductCard;