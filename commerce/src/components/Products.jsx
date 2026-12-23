import React from 'react'
import {useGetAllProductsQuery} from "../apis/dummyDataApi";
import styles from "./products.module.css"

const Products = () => {
    const { data, isLoading, isError } = useGetAllProductsQuery();

    if (isLoading) return <p>Loading products...</p>;
    if (isError) return <p>Could not load products.</p>;

    return (
        <div className={styles.products}>
            {
                data?.products?.map((product) => (
                    <div key={product.id}>
                        <img src={product.images[0]} alt="" />
                        <h5>{product.description}</h5>
                        <p>{product.price}</p>
                    </div> 
                ))
            }
        </div>
    )
}

export default Products;



