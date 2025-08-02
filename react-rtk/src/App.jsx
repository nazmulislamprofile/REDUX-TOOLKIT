import './App.css'
import store from './app/store'
import BurgerView from './features/burger/BurgerView'
import PizzaView from './features/pizza/pizzaView'
import {Provider} from 'react-redux'
import ProductsView from './features/products/productsView'
function App() {

  return (
    <Provider store={store}>
      {/* <PizzaView/>
      <BurgerView/> */}
      <ProductsView/>
    </Provider>
  )
}

export default App
