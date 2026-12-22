import { useMemo } from 'react'
import '../styles/Sale_page.css'
import Product_card from '../components/Product_card'
import Product_Query from '../queries/Product_Query'
import { useSearchParams } from 'react-router-dom'
import ShopBy_categoryQuery from '../../shop_by_category/queries/ShopBy_categoryQuery'
import { SHOP_CATEGORIES } from '../../../config/easyTime'

function Sale() {
    const { data: rawCategories } = ShopBy_categoryQuery()
    const categories = useMemo(
        () => (Array.isArray(rawCategories) ? rawCategories : []),
        [rawCategories]
    )
    const [searchParams, setSearchParams] = useSearchParams()
    const page = Number(searchParams.get('page') || 1)
    const pageSize = Number(searchParams.get('page_size') || 14)
    const categoryId = searchParams.get('category') || ''
    const subcategoryId = searchParams.get('subcategory') || ''
    const searchTerm = searchParams.get('search') || ''
    const isOfferPage = searchParams.get('offer') === 'true'
    const isNewArrivals = searchParams.get('sort') === 'new'
    const selectedCategory = categories.find((category) => String(category.id) === categoryId)
        || categories.find((category) => category.subcategories?.some((subcategory) => String(subcategory.id) === subcategoryId))
        || null
    const selectedShopCategory = SHOP_CATEGORIES.find((category) => category.search === searchTerm)
    const categoryName = selectedCategory?.name || selectedShopCategory?.name
    const heading = isOfferPage
        ? 'Special Offers'
        : isNewArrivals
            ? 'New Arrivals'
            : categoryName
                ? `${categoryName} Collection`
                : 'Collections'
    const description = isOfferPage
        ? 'Discover selected pieces for your home at special prices.'
        : isNewArrivals
            ? 'Explore the latest additions to our collections.'
            : selectedShopCategory?.description || 'Explore curtains, blinds, fabrics, carpets, upholstery and more for your space.'

    const filter = { ...Object.fromEntries(searchParams.entries()), page, page_size: pageSize }
    const { data, isLoading, error } = Product_Query(filter)
    const products = data?.results || []

    const updateFilter = (key, value) => {
        const next = new URLSearchParams(searchParams)
        next.delete('page')
        next.delete('search')
        next.delete('offer')
        if (key === 'category') {
            next.delete('subcategory')
        }
        if (value) next.set(key, value)
        else next.delete(key)
        setSearchParams(next)
    }

    return (
        <div className="salePage-main">
            <div className="page_header">
                <div className="page_head">
                    <h1 className="page_title">{heading}</h1>
                    <p className="title_description">{description}</p>
                </div>

                <div className="shop-filter-controls">
                    <label className="shop-filter-field">
                        <span>Filter by category</span>
                        <select
                            aria-label="Filter products by category"
                            value={categoryId || selectedCategory?.id || ''}
                            onChange={(event) => updateFilter('category', event.target.value)}
                        >
                            <option value="">All categories</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>{category.name}</option>
                            ))}
                        </select>
                    </label>
                    {selectedCategory?.subcategories?.length > 0 && (
                        <label className="shop-filter-field">
                            <span>Subcategory</span>
                            <select
                                aria-label="Filter products by subcategory"
                                value={subcategoryId}
                                onChange={(event) => updateFilter('subcategory', event.target.value)}
                            >
                                <option value="">All {selectedCategory.name}</option>
                                {selectedCategory.subcategories.map((subcategory) => (
                                    <option key={subcategory.id} value={subcategory.id}>{subcategory.name}</option>
                                ))}
                            </select>
                        </label>
                    )}
                </div>
            </div>

            <div className="shop_page">
                <Product_card
                    products={products}
                    isLoading={isLoading}
                    error={error}
                    page={page}
                    pageSize={pageSize}
                    count={data?.count}
                    expandVariants
                    onPageChange={(nextPage) => {
                        const next = new URLSearchParams(searchParams)
                        next.set('page', String(nextPage))
                        setSearchParams(next)
                    }}
                />
            </div>
        </div>
    )
}

export default Sale
