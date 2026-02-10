import "./style.css"

const Basket = ({basket}) => {
    return (
        <div className="paket">
            <h2>Paket</h2>
            {basket.length === 0 ? (<p>paket dyravyi</p>) : (
                <ul>
                    {basket.map((item,index) => (
                        <li key={index}>
                            {item.name} - {item.price}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Basket