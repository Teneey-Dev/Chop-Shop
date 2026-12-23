

const Products = (props) => {

  return (
    <>
      
    
    <div className="product-container">
      <img src = {props.image} 
      className="product-images" />
      <p className="product-name">{props.name}</p>       
      {/* <p className="product-description"></p> */}
  <div className = "product-diff">
      <p className="product-price">₦{props.price.toLocaleString()}</p>     
      <button className="add-order"> Add </button>
      </div>
      </div>
</>


  )
}

export default Products




