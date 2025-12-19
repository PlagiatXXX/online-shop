import getData from "./getData";
import renderGoods from "./renderGoods";

const load = () => {
       getData().then((data) => {
            renderGoods(data.goods)
        });

};

export default load;