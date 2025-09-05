import styles from './Product.module.scss';
import PropTypes from 'prop-types';
import { useMemo, useState } from 'react';
import ProductImage from '../ProductImage/ProductImage';
import ProductForm from '../ProductForm/ProductForm';

const Product = ({ id, name, title, colors, sizes, basePrice }) => {
  const [currentSize, setCurrentSize] = useState(sizes[0].name);
  // console.log(currentSize);
  const [currentColor, setCurrentColor] = useState(colors[0]);

  // add price
  const price = useMemo(() => {
    const mySizeObject = sizes.find((size) => size.name === currentSize);
    return basePrice + mySizeObject.additionalPrice;
  }, [currentSize, sizes, basePrice]);

  // ==========================
  return (
    <article className={styles.product}>
      <div></div>
      {/* <div className={styles.imageContainer}>
        <img
          className={styles.image}
          alt={name}
          src={`${process.env.PUBLIC_URL}/images/products/shirt-${name}--${currentColor}.jpg`}
        />
      </div> */}
      <ProductImage title={title} name={name} currentColor={currentColor} />
      <div>
        <header>
          <h2 className={styles.name}> {title}</h2>
          <span className={styles.price}>Price: {price}$</span>
        </header>
        <ProductForm
          sizes={sizes}
          colors={colors}
          currentSize={currentSize}
          setCurrentSize={setCurrentSize}
          currentColor={currentColor}
          setCurrentColor={setCurrentColor}
          price={price}
          title={title}
        />
      </div>
    </article>
  );
};

Product.propTypes = {
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  colors: PropTypes.arrayOf(PropTypes.string).isRequired,
  sizes: PropTypes.arrayOf(PropTypes.object).isRequired,
  basePrice: PropTypes.number.isRequired,
};

export default Product;
