// components
import ItemMenu from "../components/ItemMenu";
import YourCart from "../components/YourCart";

const MainLayout = () => {
  return (
    <div className="container p-5">
      <div className="row g-5">
        <div className="col-12 col-xl-8">
          <h3 className="fw-semibold mb-3">Desserts</h3>
          <ItemMenu />
        </div>
        <div className="col-12 col-xl-4">
          <YourCart />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
