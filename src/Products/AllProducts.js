import React, { use, useContext, useState } from 'react'
import Navbar from '../Home/Navbar'
import { getValue } from '@testing-library/user-event/dist/utils';
import { Link } from 'react-router';
import axios from 'axios';
import { apiValue } from '../Data/AllData';
import { CartProvider, useCart } from 'react-use-cart';


function Page() {
    const {addItem}=useCart();
    const data = useContext(apiValue);
    const [search, setSearch] = useState(0);
    const getValue = (event) => {
        setSearch(event.target.value);
    }

    return(
    <div>
        <div className='container'>
            <div className='row'>
                <div className='col-md-10 m-auto'>
                    <input
                        onChange={getValue}
                        className='form-control mb-4'
                        placeholder='Search'
                    />
                </div>
                {data.map((item) => {
                    return search == 0 ? (
                        <div className='col-md-4 text-center mb-5'>
                            <img src={item.images[0]} className='w-100'></img>
                            <h5>{item.title}</h5>
                            <h5>{item.brand}</h5>
                            <h5>{item.price}$</h5>
                            <h5>{item.id}</h5>
                            <Link to={`/singleproduct/${item.id}`} className='btn btn-dark btn-block'>Details</Link>
                            <button onClick={()=>addItem(item)} className='btn btn-dark btn-block'>Add to Cart</button>
                        </div>

                    ) : item.id == search ? (
                        <div className='col-md-4 text-center mb-5'>
                            <img src={item.images[0]} className='w-100'></img>
                            <h5>{item.title}</h5>
                            <h5>{item.brand}</h5>
                            <h5>{item.price}$</h5>
                            <h5>{item.id}</h5>
                        </div>

                    ) : item.title.toUpperCase().includes(search.toUpperCase()) ? (
                        <div className='col-md-4 text-center mb-5'>
                            <img src={item.images[0]} className='w-100'></img>
                            <h5>{item.title}</h5>
                            <h5>{item.brand}</h5>
                            <h5>{item.price}$</h5>
                            <h5>{item.id}</h5>
                        </div>
                    ) : null
                })}
            </div>
        </div>
    </div>

)
}
function AllProducts() {

    return (
        <CartProvider>
            <Navbar></Navbar>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
        <Page />
        </CartProvider>
    )
}

export default AllProducts