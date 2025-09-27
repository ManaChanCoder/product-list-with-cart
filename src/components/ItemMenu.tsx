import { useEffect } from "react";
import BaklavaIcon from "../assets/image-baklava-desktop.jpg";
import BrownieIcon from "../assets/image-brownie-desktop.jpg";
import CakeIcon from "../assets/image-cake-desktop.jpg";
import CremeBruleeIcon from "../assets/image-creme-brulee-desktop.jpg";
import MacaronIcon from "../assets/image-macaron-desktop.jpg";
import MeringueIcon from "../assets/image-meringue-desktop.jpg";
import PannaCottaIcon from "../assets/image-panna-cotta-desktop.jpg";
import TiramisuIcon from "../assets/image-tiramisu-desktop.jpg";
import WaffleIcon from "../assets/image-waffle-desktop.jpg";

// components
import AddToCardBtn from "./AddToCardBtn";

// store
import { menuStore } from "../store/menuStore";

const ItemMenu = () => {
  const { menuList, addToCart, incrementCart, decrementCart, setImage } =
    menuStore();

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
    <div className="gallery-menu gap-3">
      {menuList.map((v) => (
        <div key={v.id} className="position-relative">
          <img
            src={v.img || undefined}
            alt="waffle_icon"
            className="rounded-2"
          />

          <p className="fs-7 m-0">{v.subTitle}</p>
          <p className="fw-semibold m-0">{v.mainTitle}</p>
          <span className="text-red">{`$${v.price.toFixed(2)}`}</span>
          <div className="add-cart-container">
            <AddToCardBtn
              selectedItemFN={() => addToCart(v.id)}
              incrementFN={() => incrementCart(v.id)}
              decrementFN={() => decrementCart(v.id)}
              selectItem={v.selected}
              qty={v.qty}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemMenu;
