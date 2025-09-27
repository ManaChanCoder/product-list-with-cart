import "./component.css";

import CartIcon from "../assets/icon-add-to-cart.svg";
import IncrementIcon from "../assets/icon-increment-quantity.svg";
import DecrementIcon from "../assets/icon-decrement-quantity.svg";

type TCartInfo = {
  selectItem: boolean;
  qty: number;

  incrementFN: () => void;
  decrementFN: () => void;
  selectedItemFN: () => void;
};

const AddToCardBtn = ({
  selectItem,
  qty,
  selectedItemFN,
  incrementFN,
  decrementFN,
}: TCartInfo) => {
  return (
    <div>
      {selectItem ? (
        <button className="rounded-5 cart-btn bg-red text-white py-1 d-flex justify-content-evenly align-items-center  border-red">
          <img onClick={decrementFN} src={DecrementIcon} alt="decrement_qty" />
          <p className="fs-7 m-0 fw-semibold">{qty}</p>
          <img onClick={incrementFN} src={IncrementIcon} alt="increment_qty" />
        </button>
      ) : (
        <button
          onClick={selectedItemFN}
          className="rounded-5 cart-btn py-2 d-flex align-items-center justify-content-center gap-1 border-red"
        >
          <img src={CartIcon} alt="add_to_cart" />
          <p className="fs-7 m-0 fw-semibold">Add to Cart</p>
        </button>
      )}
    </div>
  );
};

export default AddToCardBtn;
