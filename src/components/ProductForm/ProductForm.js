import PropTypes from 'prop-types';
import OptionSize from '../OptionSize/OptionSize';
import OptionColor from '../OptionColor/OptionColor';
import Button from '../Button/Button';
import styles from '../Product/Product.module.scss';

const ProductForm = ({
  sizes,
  colors,
  currentColor,
  setCurrentColor,
  currentSize,
  setCurrentSize,
  getPrice,
  title,
}) => {
  const addToCart = (event) => {
    event.preventDefault();
    console.log('Podsumowanie');
    console.log('Produkt:', title);
    console.log('Kolor:', currentColor);
    console.log('Rozmiar:', currentSize);
    console.log('Cena:', getPrice());
  };

  return (
    <form onSubmit={addToCart}>
      <div className={styles.sizes}>
        <h3 className={styles.optionLabel}>Sizes</h3>
        <ul className={styles.choices}>
          {sizes.map((size) => (
            <OptionSize
              key={size.name}
              size={size}
              currentSize={currentSize}
              setCurrentSize={setCurrentSize}
            />
          ))}
        </ul>
      </div>

      <div className={styles.colors}>
        <h3 className={styles.optionLabel}>Colors</h3>
        <ul className={styles.choices}>
          {colors.map((color) => (
            <OptionColor
              key={color}
              color={color}
              currentColor={currentColor}
              setCurrentColor={setCurrentColor}
            />
          ))}
        </ul>
      </div>

      <Button className={styles.button} type='submit'>
        <span className='fa fa-shopping-cart' />
      </Button>
    </form>
  );
};

ProductForm.propTypes = {
  sizes: PropTypes.array.isRequired,
  colors: PropTypes.array.isRequired,
  currentColor: PropTypes.string.isRequired,
  setCurrentColor: PropTypes.func.isRequired,
  currentSize: PropTypes.string.isRequired,
  setCurrentSize: PropTypes.func.isRequired,
  getPrice: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
};

export default ProductForm;
