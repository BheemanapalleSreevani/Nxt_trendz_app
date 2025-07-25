
import Cookies from 'js-cookie'
import {Component} from 'react'
import { ThreeDots } from 'react-loader-spinner'
import ProductsCard from '../ProductsCard'
import ProductsHeader from '../ProductsHeader'
import FiltersGroup from '../FiltersGroup'
import './index.css'

const categoryOptions = [
  {
    name: 'Clothing',
    categoryId: '1',
  },
  {
    name: 'Electronics',
    categoryId: '2',
  },
  {
    name: 'Appliances',
    categoryId: '3',
  },
  {
    name: 'Grocery',
    categoryId: '4',
  },
  {
    name: 'Toys',
    categoryId: '5',
  },
]

const ratingsList = [
  {
    ratingId: '4',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-four-stars-img.png',
  },
  {
    ratingId: '3',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-three-stars-img.png',
  },
  {
    ratingId: '2',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-two-stars-img.png',
  },
  {
    ratingId: '1',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-one-star-img.png',
  },
]

const sortbyOptions = [
  {
    optionId: 'PRICE_HIGH',
    displayText: 'Price (High-Low)',
  },
  {
    optionId: 'PRICE_LOW',
    displayText: 'Price (Low-High)',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class AllProductsSection extends Component {
    state = {
        productsList: [],
        apistatus: apiStatusConstants.initial,
        activeOptionId: sortbyOptions[0].optionId,
        activeratingId: '',
        activecategoryId: '',
        searchinput: ''
    }
    componentDidMount () {
        this.getproductdata()
    }
    getproductdata = async() => {
        this.setState({apistatus: apiStatusConstants.inProgress})
        const jwtToken = Cookies.get('jwt_token')
        const {activeOptionId, activecategoryId, searchinput, activeratingId} = this.state
        const apiurl = `https://apis.ccbp.in/products?sort_by=${activeOptionId}&category=${activecategoryId}&title_search=${searchinput}&rating=${activeratingId}`
        const options = {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        }
        const response = await fetch(apiurl, options)
        if(response.ok === true){
            const data = await response.json()
            const newupdated = data.products.map(product => ({
                id: product.id,
                brand: product.brand,
                imageUrl: product.image_url,
                price: product.price,
                rating: product.rating,
                title: product.title

            }))
            this.setState({productsList: newupdated, apistatus: apiStatusConstants.success})
        }else {
          this.setState({
            apistatus: apiStatusConstants.failure
          })
        }

    }
    updateActiveOptionId = (activeid) => {
        this.setState({activeOptionId: activeid}, this.getproductdata)
    }

    renderProductsListView = () => {
      const {productsList, activeOptionId} = this.state
      const shouldShowProductsList = productsList.length > 0

      return shouldShowProductsList ? (
        <div className="all-products-container">
          <ProductsHeader
            activeOptionId={activeOptionId}
            sortbyOptions={sortbyOptions}
            updateActiveOptionId={this.updateActiveOptionId}
          />
          <ul className="products-list">
            {productsList.map(product => (
              <ProductsCard productData={product} key={product.id} />
            ))}
          </ul>
        </div>
      ) : (
        <div className="no-products-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-no-products-view.png"
            className="no-products-img"
            alt="no products"
          />
          <h1 className="no-products-heading">No Products Found</h1>
          <p className="no-products-description">
            We could not find any products. Try other filters.
          </p>
        </div>
      )
    }

    renderLoadingView = () => (
      <div className="products-loader-container">
        <ThreeDots color="#0b69ff" height="50" width="50" />
      </div>
    )

    renderFailureView = () => (
      <div className="products-error-view-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-products-error-view.png"
          alt="products failure"
          className="products-failure-img"
        />
        <h1 className="product-failure-heading-text">
          Oops! Something Went Wrong
        </h1>
        <p className="products-failure-description">
          We are having some trouble processing your request. Please try again.
        </p>
      </div>
    )

    renderAllProducts = () => {
      const {apistatus} = this.state
      switch(apistatus) {
        case apiStatusConstants.success:
          return this.renderProductsListView()
        case apiStatusConstants.failure:
          return this.renderFailureView()
        case apiStatusConstants.inProgress:
          return this.renderLoadingView()
        default:
          return null
      }
    }

    changesearchInput = (searchvalue) => {
      this.setState({searchinput: searchvalue})
    }
    entersearchInput = () => {
      this.getproductdata()
    }

    changeCategory = (categoryid) => {
      this.setState({activecategoryId: categoryid}, this.getproductdata)
    }

    changeRating = (ratingid) => {
      this.setState({activeratingId: ratingid}, this.getproductdata)
    }

    clearFilters = () => {
      this.setState({
        searchinput: '',
        activecategoryId: '',
        activeratingId: ''
      }, this.getproductdata)
    }

    render() {
      const {searchinput, activecategoryId, activeratingId} = this.state
        return(
          <div className='all-products-section'>
            <FiltersGroup 
              searchinput = {searchinput}
              categoryOptions = {categoryOptions}
              ratingsList = {ratingsList}
              changesearchInput = {this.changesearchInput}
              entersearchInput = {this.entersearchInput}
              activecategoryId = {activecategoryId}
              activeratingId = {activeratingId}
              changeCategory= {this.changeCategory}
              changeRating = {this.changeRating}
              clearFilters = {this.clearFilters}
            />
              {this.renderAllProducts()}

          </div>
        )
    }
}

export default AllProductsSection
