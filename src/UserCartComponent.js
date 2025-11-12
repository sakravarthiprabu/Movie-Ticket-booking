import React from "react";
import jsPDF from "jspdf";
import { useNavigate } from "react-router-dom"; // 👈 import useNavigate
import './UserCartComponent.css';

function UserCartComponent({
  cartCourses,
  deleteCourseFromCartFunction,
  totalAmountCalculationFunction,
  setCartCourses,
}) {
  const navigate = useNavigate(); // 👈 initialize navigate

  const generatePDF = () => {
    const doc = new jsPDF();

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("🛒 Shopping Cart Summary", 20, 20);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(16);

    let y = 40;

    if (cartCourses.length === 0) {
      doc.text("Your cart is empty!", 20, y);
    } else {
      cartCourses.forEach((item, index) => {
        doc.text(`${index + 1}. ${item.product.name}`, 20, y);
        doc.text(`Price: ₹${item.product.price}`, 20, y + 10);
        doc.text(`Quantity: ${item.quantity}`, 20, y + 20);
        doc.text(`Total: ₹${item.product.price * item.quantity}`, 20, y + 30);
        y += 50;
      });

      doc.setFont("helvetica", "bold");
      doc.text(`Grand Total: ₹${totalAmountCalculationFunction()}`, 20, y);
    }

    doc.save("Shopping_Cart.pdf");
  };

  // const handleCheckout = () => {

  //   navigate("/payment"); // 👉 Navigate to payment page
  // };
  const canteen_amt=totalAmountCalculationFunction()||0

  return (
    <div className={`cart ${cartCourses.length > 0 ? "active" : ""}`}>
      <h2>My Cart</h2>
      {cartCourses.length === 0 ? (
        <p className="empty-cart">GSS, your cart is empty.</p>
      ) : (
        <div>
          <ul>
            {cartCourses.map((item) => (
              <li key={item.product.id} className="cart-item">
                <div>
                  <div className="item-info">
                    <div className="item-image">
                      <img src={item.product.image} width="200px" alt={item.product.name} />
                    </div>
                    <div className="item-details">
                      <h3>{item.product.name}</h3>
                      <p>Price: ₹{item.product.price}</p>
                      <p>Quantity: {item.quantity}</p>
                    </div>
                  </div>
                  <div className="item-actions">
                    <button
                      className="remove-button"
                      onClick={() => deleteCourseFromCartFunction(item.product)}
                    >
                      Remove Product
                    </button>
                    <div className="quantity">
                      <button
                        style={{ margin: "1%" }}
                        onClick={() =>
                          setCartCourses((prev) =>
                            prev.map((prevItem) =>
                              prevItem.product.id === item.product.id
                                ? { ...prevItem, quantity: item.quantity + 1 }
                                : prevItem
                            )
                          )
                        }
                      >
                        +
                      </button>
                      <p className="quant">{item.quantity}</p>
                      <button
                        onClick={() =>
                          setCartCourses((prev) =>
                            prev.map((prevItem) =>
                              prevItem.product.id === item.product.id
                                ? { ...prevItem, quantity: Math.max(item.quantity - 1, 1) }
                                : prevItem
                            )
                          )
                        }
                      >
                        -
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="checkout-section">
            <div className="checkout-total">
              <p className="total">Total Amount: ₹{canteen_amt}</p>
            </div>
            <button
              className="checkout-button"
              onClick={() => {
                const existingData = JSON.parse(localStorage.getItem('booking'))
                const updatedData = {
                  ...existingData,
                  canteen_amount:canteen_amt
                }
                console.log(updatedData)
                localStorage.setItem('booking', JSON.stringify(updatedData))
                navigate("/GPay", {
                  state: {
                    cartCourses: cartCourses,
                    totalPrice: totalAmountCalculationFunction(),
                  },
                })
              }}
            >
              ✅ Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserCartComponent;
