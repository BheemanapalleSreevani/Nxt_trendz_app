
import {Component} from 'react'
import Cookies from 'js-cookie'
import { ThreeDots } from 'react-loader-spinner'

import ProductsCard from '../ProductsCard'
import './index.css'

const apiConstants = {
  initial: 'initial',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inprogress: 'IN_PROGRESS'
}
class PrimeDealsSection extends Component {
  state = {
    primelist: [],
    apistatus: apiConstants.initial
  }
  componentDidMount () {
    this.getprimedealslist()
  }
  getprimedealslist = async() =>{
    this.setState({
      apistatus: apiConstants.inprogress
    })
    const jwtToken = Cookies.get('jwt_token')
    const apiurl = 'https://apis.ccbp.in/prime-deals'
    const options = {
      method: 'GET',
      headers : {
        Authorization : `Bearer ${jwtToken}`
      }
    }
    const response = await fetch(apiurl, options)
    if(response.ok === true){
      const fetcheddata = await response.json()
      const newdata = fetcheddata.prime_deals.map(product => ({
        id: product.id,
        brand: product.brand,
        price: product.price,
        title: product.title,
        imageUrl: product.image_url,
        rating: product.rating

      }))
      this.setState({primelist: newdata, apistatus: apiConstants.success})
    }
    if(response.status === 401){
      this.setState({apistatus: apiConstants.failure})
    }

  }

  renderPrimeDealsList = () => {
    const {primelist} = this.state
    return (
      <div>
        <h1 className="primedeals-list-heading">Exclusive Prime Deals</h1>
        <ul className="products-list">
          {primelist.map(product => (
            <ProductsCard productData={product} key={product.id} />
          ))}
        </ul>
      </div>
    )
  }

  renderPrimeDealsFailureView = () => (
    <img
      src="https://assets.ccbp.in/frontend/react-js/exclusive-deals-banner-img.png"
      alt="Register Prime"
      className="register-prime-image"
    />
  )

  renderLoadingView = () => (
    <div className="products-loader-container">
      <ThreeDots color="#0b69ff" height="50" width="50" />
    </div>
  )

  render() {
    const {apistatus} = this.state
  
      switch (apistatus) {
        case apiConstants.success:
          return this.renderPrimeDealsList()
        case apiConstants.failure:
          return this.renderPrimeDealsFailureView()
        case apiConstants.inprogress:
          return this.renderLoadingView()
        default:
          return null

      }
  }
}

export default PrimeDealsSection