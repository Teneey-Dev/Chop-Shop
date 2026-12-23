
import Footer from "./Components/Footer.jsx"
import Header from "./Components/Header"
import Products from "./Components/Products"
import products from "./ProductData.js"


const App = () => {
  const productElements = products.map((product) =>{
    return(
<Products 
      key = {product.id}
      {...product}
      />
    )
  })
  return (
    <>
    <Header />
    <main className="product-grid">
  {productElements}
  </main>
  <Footer />
    </>
  )
}

export default App

