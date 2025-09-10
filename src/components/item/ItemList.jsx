// src/components/item/ItemList.jsx
import Item from './Item';

const ItemList = ({ products }) => {
  return (
    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      {products.map(product => (
        <div className="col" key={product.id}>
          <Item product={product} />
        </div>
      ))}
    </div>
  );
};

export default ItemList;