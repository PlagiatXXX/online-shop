import getData from "./getData"
import renderGoods from "./renderGoods"
import { categoryFilter } from "./filters"

const catalog = () => {
const btnCatalog = document.querySelector('.catalog-button > button')
const catalogModal = document.querySelector('.catalog')
const catalogModalItems = document.querySelectorAll('.catalog li')

let isOpen = false

btnCatalog.addEventListener('click', () => {
isOpen = !isOpen
    if(isOpen) {

        catalogModal.style.display = 'block'
    } else {

        catalogModal.style.display = ''
    }
    
})
catalogModalItems.forEach(item => {
    item.addEventListener('click', () => {
        const text = item.textContent
        // btnCatalog.textContent = text

        getData().then((data) => {
            renderGoods(categoryFilter(data.goods, text))
        });
    })
})
}

export default catalog