// icons
import EmptyCartIcon from "../assets/illustration-empty-cart.svg";
import CarbonNeutralIcon from "../assets/icon-carbon-neutral.svg";
import { IoIosCloseCircleOutline } from "react-icons/io";
import CheckIcon from "../assets/icon-order-confirmed.svg";
import BaklavaIcon from "../assets/image-baklava-desktop.jpg";
import BrownieIcon from "../assets/image-brownie-desktop.jpg";
import CakeIcon from "../assets/image-cake-desktop.jpg";
import CremeBruleeIcon from "../assets/image-creme-brulee-desktop.jpg";
import MacaronIcon from "../assets/image-macaron-desktop.jpg";
import MeringueIcon from "../assets/image-meringue-desktop.jpg";
import PannaCottaIcon from "../assets/image-panna-cotta-desktop.jpg";
import TiramisuIcon from "../assets/image-tiramisu-desktop.jpg";
import WaffleIcon from "../assets/image-waffle-desktop.jpg";

// store
import { menuStore } from "../store/menuStore";
import { useEffect } from "react";

// components

const YourCart = () => {
  const { menuList, setImage } = menuStore();
  const filtered = menuList.filter((v) => v.selected);

  const getQty = menuList.reduce((sum, current) => sum + current.qty, 0);
  const getTotal = menuList.reduce((sum, current) => sum + current.total, 0);

  const deleteOrder = (id: number) => {
    const updatedList = menuList.map((v) =>
      v.id === id ? { ...v, selected: false, qty: 0, total: 0 } : v
    );
    setImage(updatedList);
  };

  useEffect(() => {
    const menuImg = menuList.map((v) => {
      if (v.id === 1) return { ...v, img: WaffleIcon };
      if (v.id === 2) return { ...v, img: BaklavaIcon };
      if (v.id === 3) return { ...v, img: MacaronIcon };
      if (v.id === 4) return { ...v, img: TiramisuIcon };
      if (v.id === 5) return { ...v, img: CremeBruleeIcon };
      if (v.id === 6) return { ...v, img: MeringueIcon };
      if (v.id === 7) return { ...v, img: CakeIcon };
      if (v.id === 8) return { ...v, img: BrownieIcon };
      if (v.id === 9) return { ...v, img: PannaCottaIcon };
      return v;
    });
    setImage(menuImg);
  }, []);

  return (
    <>
      {menuList.some((v) => v.selected) ? (
        <div className="bg-rose-50 py-2 px-3 cart-item rounded-2">
          <h3 className="text-red fw-semibold">Your Cart ({getQty})</h3>
          <div className="d-flex flex-column gap-3 mt-3">
            {filtered.map((v) => (
              <div key={v.id} className="d-flex justify-content-between">
                <div className="">
                  <p className="m-0 fw-semibold fs-7">{v.mainTitle}</p>
                  <div className="d-flex gap-2 align-items-center">
                    <span className="fw-semibold fs-8">{v.qty}</span>
                    <span className="opacity-75">{`@${v.price.toFixed(
                      2
                    )}`}</span>
                    <span className="">{v.total.toFixed(2)}</span>
                  </div>
                </div>
                <IoIosCloseCircleOutline
                  onClick={() => deleteOrder(v.id)}
                  className="text-red fs-4 cursor-pointer"
                />
              </div>
            ))}
          </div>
          <div className="d-flex justify-content-between align-items-center my-3">
            <p className="m-0 fs-7">Order Total</p>
            <p className="m-0 fw-bold fs-5">${getTotal.toFixed(2)}</p>
          </div>
          <div className="d-flex justify-content-center align-items-center gap-2 rounded-2 bg-rose-100 py-2 mb-2">
            <img src={CarbonNeutralIcon} alt="carbon_neutral_icon" />
            <p className="m-0 fs-8">
              This is a <span className="fw-bold">carbon-neutral</span> delivery
            </p>
          </div>
          <button
            type="button"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            className="btn btn-danger w-100 rounded-5"
          >
            Confirm Order
          </button>
        </div>
      ) : (
        <div className="bg-rose-50 py-2 px-3 cart-item rounded-2">
          <h3 className="text-red fw-semibold">Your Cart (0)</h3>
          <div className="text-center">
            <img src={EmptyCartIcon} alt="empty_cart_icon" />
            <p className="fs-7 fw-light">Your added items will appear here</p>
          </div>
        </div>
      )}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content p-3">
            <div className="">
              <img
                src={CheckIcon}
                alt="confirmed_order"
                className="check-order-size"
              />
              <h1
                className="modal-title fs-4 fw-bold m-0"
                id="exampleModalLabel"
              >
                Order Confirmed
              </h1>
              <span className="fs-8">We hope you enjoy your food!</span>
            </div>
            <div className="modal-body bg-rose-50">
              {filtered.map((v) => (
                <div
                  key={v.id}
                  className="d-flex justify-content-between border-b pb-2"
                >
                  <div className="d-flex gap-3">
                    <img
                      src={v.img}
                      className="order-img-size rounded-2"
                      alt=""
                    />
                    <div className="">
                      <p className="m-0">{v.mainTitle}</p>
                      <div className="d-flex gap-2">
                        <span>{v.qty}x</span>
                        <span className="">@{v.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <p className="fw-bold">${v.total.toFixed(2)}</p>
                </div>
              ))}
              <div className="d-flex justify-content-between align-items-center mt-3">
                <p className="fs-7 m-0">Order Total</p>
                <p className="fs-5 fw-bold m-0">{`$${getTotal.toFixed(2)}`}</p>
              </div>
            </div>
            <div className="">
              <button
                onClick={() => window.location.reload()}
                // data-bs-dismiss="modal"
                className="btn btn-danger py-1 text-white rounded-4 w-100 mt-2"
              >
                Start New Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default YourCart;
