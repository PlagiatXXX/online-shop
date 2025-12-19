export const searchFilter = (goods, value) => {
    return goods.filter((goodsItem) => {
        return goodsItem.title.toLowerCase().includes(value.toLowerCase())
    })
    }
export const categoryFilter = (goods, value) => {
    return goods.filter((goodsItem) => {
        return goodsItem.category === value
    })
    }
export const priceFilter = (goods, min = 0, max = Infinity) => {
    return goods.filter((goodsItem) => {
        return goodsItem.price >= min && goodsItem.price <= max
    })
    }
export const saleFilter = (goods) => {
    return goods.filter((goodsItem) => {
        return goodsItem.sale === true
    })
    }