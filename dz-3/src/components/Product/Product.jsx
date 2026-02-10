import "./style.css"
import RenderProduct from "../RenderProduct/RenderProduct"

const ProductList = ({addToBasket}) => {
    const products = [
        {
            id: 1,
            name: "headphones",
            price: "2500сом",
            img: "https://img-edg.joomcdn.net/839f23aaec9fc8471d244e3b765327fcfbe22e39_original.jpeg"
        },
        {
            id: 2,
            name: "keyboard",
            price: "1500сом",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2ajOD4WbyqGFX-tTMPXqEk2mtfJ2CFZLtEg&s"
        },
        {
            id: 3,
            name: "mouse",
            price: "2300сом",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaRMYbigyshP-Pd1Cm79hiQjeEBxUwhJVZwg&s"

        }
    ]

    return (
        <div className="product-container">
            {products.map(product => (<RenderProduct key = {product.id} product = {product} addToBasket={addToBasket}  />))}
        </div>
    )
}



export default ProductList;