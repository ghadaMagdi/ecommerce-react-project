
import React from 'react'
import Navbar from '../Home/Navbar'
import { CartProvider, useCart } from 'react-use-cart'

function Cart() {
    const {
        items,
        totalUniqueItems,
        updateItemQuantity,
        removeItem,
        totalItems,
        cartTotal,
        emptyCart,
        isEmpty
    } = useCart();
    if (isEmpty) {
        return (
            <div className='text-center'>

                <img src='img/empty.webp'></img>
                <h4>Your Cart is empty...</h4>
            </div>
        )
    }
    return (
        <div>
            <div className='container'>
                <div className='row'>
                    <div className='col-md-10 m-auto'>
                        <h3 className='text-center'>Cart ({totalUniqueItems})
                            <button onClick={() => emptyCart()} className='btn btn-danger'> Empty cart</button>
                        </h3>

                        <table className='table table-dark text-center'>
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Quantity</th>
                                    <th>Price</th>
                                    <th>Operation</th>
                                </tr>
                            </thead>

                            <tbody>
                                {items.map((element) => {
                                    return (
                                        <tr key={element.id}>
                                            <td>
                                                <img
                                                    style={{ width: "70px" }}
                                                    src={element.images[0]}
                                                    alt={element.title}
                                                />
                                            </td>

                                            <td>{element.title}</td>
                                            <td>{element.quantity}</td>
                                            <td>{Math.ceil(element.price * element.quantity)}$</td>

                                            <td>
                                                <button
                                                    className='btn btn-warning m-xl-2'
                                                    onClick={() => updateItemQuantity(element.id, element.quantity - 1)}
                                                >-</button>

                                                <button
                                                    className='btn btn-success m-xl-2'
                                                    onClick={() => updateItemQuantity(element.id, element.quantity + 1)}
                                                >+</button>

                                                <button
                                                    className='btn btn-danger'
                                                    onClick={() => removeItem(element.id)}
                                                >&times;</button>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>

                            <tfoot>
                                <tr>
                                    <td>Total</td>
                                    <td>---------</td>
                                    <td>{totalItems}</td>
                                    <td>{Math.ceil(cartTotal)}</td>
                                    <td></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

function AllCart() {
    return (
        <CartProvider>
            <Navbar />
            <br />
            <br />
            <br />
            <br />
            <Cart />
        </CartProvider>
    )
}

export default AllCart
