import React from 'react'
import { Link } from 'react-router'
import { useCart } from 'react-use-cart'
function Navbar() {
    const {totalItems}= useCart();
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-light  p-2">
                <div className="container">
                    <Link className="navbar-brand" to="/">Marketly</Link>
                    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ml-auto align-items-center">
                            <li className="nav-item active">
                                <Link className="nav-link" to="/download">Download <span className="sr-only">(current)</span></Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/about">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/products">products </Link>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">{/*<!-- Button trigger modal -->*/}
                                    <button type="button" className="btn btn-primary" data-toggle="modal" data-target="#exampleModal">
                                        <i className="fa-solid fa-comment"></i> Send Feedback
                                    </button>

                                    {/*<!-- Modal --> */}
                                    <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel"
                                        aria-hidden="true">
                                        <div className="modal-dialog">
                                            <div className="modal-content">
                                                <div className="modal-header">
                                                    <h5 className="modal-title" id="exampleModalLabel">Modal title</h5>
                                                    <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                                                        <span aria-hidden="true">&times;</span>
                                                    </button>
                                                </div>
                                                <div className="modal-body">
                                                    ...
                                                </div>
                                                <div className="modal-footer">
                                                    <button type="button" className="btn btn-secondary"
                                                        data-dismiss="modal">Close</button>
                                                    <button type="button" className="btn btn-primary">Save changes</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            </li>
                               <li className="nav-item">
                                <Link className="nav-link" to="/Cart"> <i class="fa-solid fa-cart-shopping">  ({totalItems})</i></Link>
                            </li>
                        </ul>


                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar