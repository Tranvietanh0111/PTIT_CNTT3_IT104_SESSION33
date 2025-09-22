type Action = {
  type: string;
  payload: any;
};

const defaultState = {
  cart: [
    {
      id: 1,
      title: "Cake",
      price: 10,
      quantity: 3,
      stock: 8,
    },
    {
      id: 2,
      title: "Hamburger",
      price: 15,
      quantity: 5,
      stock: 6,
    },
  ],
};

const initialState = {
  cart: JSON.parse(localStorage.getItem("cart") || "null") || defaultState.cart,
  notification: "",
};

export const reducerCart = (state = initialState, action: Action) => {
  switch (action.type) {
    case "ADD": {
      const product = action.payload;
      const index = state.cart.findIndex((item: any) => item.id === product.id);
      let newCart = [...state.cart];

      if (index >= 0) {
        if (newCart[index].quantity + 1 > product.stock) {
          alert("Số lượng sản phẩm vượt quá số lượng trong kho");
          return state;
        }
        newCart[index].quantity += 1;
      } else {
        newCart.push({ ...product, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(newCart));
      return { ...state, cart: newCart, notification: "Add to cart successfully" };
    }

    case "DELETE": {
      const newCart = state.cart.filter((item: any) => item.id !== action.payload.id);
      localStorage.setItem("cart", JSON.stringify(newCart));
      return { ...state, cart: newCart, notification: "Delete cart successfully" };
    }

    default:
      return state;
  }
};