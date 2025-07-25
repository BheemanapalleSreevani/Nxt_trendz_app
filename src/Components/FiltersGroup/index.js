
import {BsSearch} from 'react-icons/bs'

import './index.css'

const FiltersGroup = props => {
    const {clearFilters} = props

    const renderRatingsFiltersList = () => {
        const {ratingsList} = props

        return ratingsList.map(rating => {
            const {activeratingId, changeRating} = props
            const onClickRatingItem = () => {
                changeRating(rating.ratingId)
            }
            const ratingClassName = activeratingId === rating.ratingId ? `and-up active-rating` : `and-up`

            return (
                <li
                className="rating-item"
                key={rating.ratingId}
                onClick={onClickRatingItem}
                >
                    <img
                        src={rating.imageUrl}
                        alt={`rating ${rating.ratingId}`}
                        className="rating-img"
                    />
                    <p className={ratingClassName}>& up</p>
                </li>
            )
        })
    }

    const renderRatingsFilters = () => (
        <div>
            <h1 className="rating-heading">Rating</h1>
            <ul className="ratings-list">{renderRatingsFiltersList()}</ul>
        </div>
    )

    const renderCategoriesList = () => {
        const {categoryOptions} = props

        return categoryOptions.map(category => {
            const {changeCategory, activecategoryId} = props
            const onClickCategoryItem = () => {
                changeCategory(category.categoryId)
            }
            const isActive = category.categoryId === activecategoryId
            const categoryClassName = isActive ? `category-name active-category-name` : `category-name`

            return (
                <li
                className="category-item"
                key={category.categoryId}
                onClick={onClickCategoryItem}
                >
                    <p className={categoryClassName}>{category.name}</p>
                </li>
            )
        })
    }

    const renderProductCategories = () => (
        <>
            <h1 className="category-heading">Category</h1>
            <ul className="categories-list">{renderCategoriesList()}</ul>
        </>
    )

    const onChangeSearchInput = (event) => {
        const {changesearchInput} = props
        changesearchInput(event.target.value)
    }
    const onEnterSearchInput = (event) => {
        const {entersearchInput} = props
        if(event.key === 'Enter'){
            entersearchInput()
        }
    }

    const renderSearchInput = () => {
        const {searchinput} = props
        return (
            <div className="search-input-container">
                <input
                value={searchinput}
                type="search"
                className="search-input"
                placeholder="Search"
                onChange={onChangeSearchInput}
                onKeyDown={onEnterSearchInput}
                />
                <BsSearch className="search-icon" />
            </div>
        )
    }

    return (
        <div className="filters-group-container">
            {renderSearchInput()}
            {renderProductCategories()}
            {renderRatingsFilters()}
            <button
                type="button"
                className="clear-filters-btn"
                onClick={clearFilters}
            >
                Clear Filters
            </button>
        </div>
  )
}

export default FiltersGroup
