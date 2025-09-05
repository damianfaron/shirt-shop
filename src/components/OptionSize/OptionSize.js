import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from '../Product/Product.module.scss';

const OptionSize = ({ size, currentSize, setCurrentSize }) => {
  return (
    <li>
      <button
        type='button'
        className={clsx(currentSize === size.name && styles.active)}
        onClick={() => {
          setCurrentSize(size.name);
        }}
      >
        {size.name}
      </button>
    </li>
  );
};

OptionSize.propTypes = {
  size: PropTypes.shape({
    name: PropTypes.string.isRequired,
    additionalPrice: PropTypes.number.isRequired,
  }).isRequired,
  currentSize: PropTypes.string.isRequired,
  setCurrentSize: PropTypes.func.isRequired,
};

export default OptionSize;
