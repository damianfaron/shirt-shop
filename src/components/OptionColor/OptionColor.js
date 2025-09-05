import clsx from 'clsx';
import styles from '../Product/Product.module.scss';
import PropTypes from 'prop-types';

const OptionColor = ({ color, currentColor, setCurrentColor }) => {
  // change color
  const prepareColorClassName = (color) => {
    return styles[
      'color' + color[0].toUpperCase() + color.substr(1).toLowerCase()
    ];
  };

  return (
    <li>
      <button
        type='button'
        className={clsx(
          prepareColorClassName(color),
          currentColor === color && styles.active
        )}
        onClick={() => setCurrentColor(color)}
      />
    </li>
  );
};

OptionColor.propTypes = {
  color: PropTypes.string.isRequired,
  currentColor: PropTypes.string.isRequired,
  setCurrentColor: PropTypes.func.isRequired,
};

export default OptionColor;
