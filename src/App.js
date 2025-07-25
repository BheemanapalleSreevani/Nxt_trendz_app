
import {BrowserRouter, Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './Components/LoginForm'
import Home from './Components/Home'
import Products from './Components/Products'
import Cart from './Components/Cart'
import NotFound from './Components/NotFound'
import ProductItemDetails from './Components/ProductItemDetails'

import './App.css'
import ProtectedRoute from './Components/ProtectedRoute'

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/login" component={LoginForm} />
      <ProtectedRoute exact path='/' component={Home} />
      <ProtectedRoute exact path="/products" component={Products} />
      <ProtectedRoute exact path="/products/:id" component={ProductItemDetails} />
      <ProtectedRoute exact path="/cart" component={Cart} />
      <Route exact path="/not-found" component={NotFound} />
      <Redirect to='/not-found' />
    </Switch>
  </BrowserRouter>
)

export default App
