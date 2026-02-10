import "./style.css"

const RenderProduct = ({product, addToBasket}) => {


    return (
        <div>
            <div className="container">
                <div style={{backgroundImage:`url(${product.img})`}} className="card">
                    <div className="product-info">
                        <h3>{product.name}</h3>
                        <span>{product.price}</span>
                    </div>
                </div>
                <button onClick={() => addToBasket(product)}
                 className="add-product">add to cart</button>
            </div>
        </div>
    )
}
export default RenderProduct;