import bread from "../images/bread.jpg";
import pizza from "../images/pizza.jpg";
import humberger from "../images/Hamburger.jpg";
import cake from "../images/Cake.jpg";
import { useState } from "react";
import type { Product } from "../interface/interface";
import { useDispatch } from "react-redux";

const data = [
  {
    id: 1,
    title: "Pizza",
    image: pizza,
    content: "pizza",
    price: 30,
    quantity: 0,
    stock: 5,
  },
  {
    id: 2,
    title: "Hamburger",
    image: humberger,
    content: "humberger",
    price: 15,
    quantity: 6,
    stock: 6,
  },
  {
    id: 3,
    title: "Bread",
    image: bread,
    content: "bread",
    price: 20,
    quantity: 7,
    stock: 7,
  },
  {
    id: 4,
    title: "Cake",
    image: cake,
    content: "cake",
    price: 10,
    quantity: 8,
    stock: 8,
  },
];

export default function ProductList() {
  const [product, setProduct] = useState<Product[]>(data);
  const dispatch = useDispatch();

  const addToCart = (item: Product) => {
    dispatch({
      type: "ADD",
      payload: item,
    });
  };

  return (
    <div>
      <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
        <div className="panel panel-primary">
          <div className="panel-heading">
            <h1 className="panel-title">List Products</h1>
          </div>
          <div className="panel-body" id="list-product">
            {product.map((item) => {
              return (
                <div key={item.id}>
                  <div className="media product">
                    <div className="media-left">
                      <a href="#">
                        <img
                          className="media-object"
                          src={item.image}
                          alt="pizza"
                        />
                      </a>
                    </div>
                    <div className="media-body">
                      <h4 className="media-heading">{item.title}</h4>
                      <p>{item.content}</p>
                      {item.quantity === 0 ? (
                        <span className="price">{item.price} USD</span>
                      ) : (
                        <>
                          <>
                            <input
                              name="quantity-product-1"
                              type="number"
                              defaultValue={4}
                              max={item.quantity}
                              min={1}
                            />
                            <a
                              onClick={() => addToCart(item)}
                              data-product={item.id}
                              className="price"
                              style={{ cursor: "pointer" }}
                            >
                              {item.price} USD{" "}
                            </a>
                          </>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* <div>
              <div className="media product">
                <div className="media-left">
                  <a href="#">
                    <img className="media-object" src={humberger} alt="pizza" />
                  </a>
                </div>
                <div className="media-body">
                  <h4 className="media-heading">Hamburger</h4>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. At
                    dicta asperiores veniam repellat unde debitis quisquam
                    magnam magni ut deleniti!
                  </p>
                  <input
                    name="quantity-product-1"
                    type="number"
                    defaultValue={4}
                  />
                  <a data-product={1} className="price">
                    15 USD{" "}
                  </a>
                </div>
              </div>
            </div>

            <div>
              <div className="media product">
                <div className="media-left">
                  <a href="#">
                    <img className="media-object" src={bread} alt="pizza" />
                  </a>
                </div>
                <div className="media-body">
                  <h4 className="media-heading">Bread</h4>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. At
                    dicta asperiores veniam repellat unde debitis quisquam
                    magnam magni ut deleniti!
                  </p>
                  <input
                    name="quantity-product-1"
                    type="number"
                    defaultValue={1}
                  />
                  <a data-product={1} className="price">
                    20 USD{" "}
                  </a>
                </div>
              </div>
            </div>

            <div>
              <div className="media product">
                <div className="media-left">
                  <a href="#">
                    <img className="media-object" src={cake} alt="pizza" />
                  </a>
                </div>
                <div className="media-body">
                  <h4 className="media-heading">Cake</h4>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. At
                    dicta asperiores veniam repellat unde debitis quisquam
                    magnam magni ut deleniti!
                  </p>
                  <input
                    name="quantity-product-1"
                    type="number"
                    defaultValue={1}
                  />
                  <a data-product={1} className="price">
                    10 USD{" "}
                  </a>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}