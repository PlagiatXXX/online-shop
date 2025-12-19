import getData from "./getData";
import renderGoods from "./renderGoods";
import { priceFilter, saleFilter } from "./filters";

const priceFilterModule = () => {
  const minInput = document.getElementById("min");
  const maxInput = document.getElementById("max");
  const checkBox = document.getElementById("discount-checkbox");
  const checkmark = document.querySelector(".filter-check_checkmark");

  const updateCheckmark = () => {
    if (checkBox.checked) {
      checkmark.classList.add("checked");
    } else {
      checkmark.classList.remove("checked");
    }
  };

  const applyPriceFilter = () => {
    const min = parseFloat(minInput.value) || 0;
    const max = parseFloat(maxInput.value) || Infinity;

    getData().then((data) => {
      let filteredData = priceFilter(data.goods, min, max);
      if (checkBox.checked) {
        filteredData = saleFilter(filteredData);
      }
      renderGoods(filteredData);
    });
  };

  minInput.addEventListener("input", applyPriceFilter);
  maxInput.addEventListener("input", applyPriceFilter);
  checkBox.addEventListener("change", () => {
    updateCheckmark();
    applyPriceFilter();
  });
};

export default priceFilterModule;
