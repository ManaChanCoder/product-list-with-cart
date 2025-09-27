import "./modal.css";

// icons
import GreenCheckIcon from "../assets/icon-order-confirmed.svg";

// icons
import Waffle from "../assets/image-waffle-desktop.jpg";

export default function OrderConfirmed() {
  return (
    <div
      className="d-flex justify-content-center align-items-center w-100"
      style={{ height: "100vh" }}
    >
      <div className="modal-size bg-white p-3 rounded-2 text-black">
        <img src={GreenCheckIcon} alt="check_order" />
        <h2 className="fw-bold">Order Confirmed</h2>
        <span className="fs-8">We hope you enjoy your food!</span>

        <div className="p-2 bg-rose-50">
          <div className="d-flex justify-content-between border-b pb-2">
            <div className="d-flex gap-3">
              <img src={Waffle} className="order-img-size rounded-2" alt="" />
              <div className="">
                <p className="m-0">Tiramisu</p>
                <div className="d-flex gap-2">
                  <span>1x</span>
                  <span className="">@5.50</span>
                </div>
              </div>
            </div>
            <p className="fw-bold">$23</p>
          </div>
          <div className="d-flex justify-content-between mt-3">
            <p className="fs-7 m-0">Order Total</p>
            <p className="fs-5 fw-bold">$25</p>
          </div>
        </div>
        <button className="btn btn-danger py-1 text-white rounded-4 w-100 mt-2">
          Start New Order
        </button>
      </div>
    </div>
  );
}
