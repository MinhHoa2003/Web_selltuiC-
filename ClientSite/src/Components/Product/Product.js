import clsx from 'clsx';
import './Product.scss';
import default_product_image from '../../assets/imgs/default_product_image.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faWallet } from '@fortawesome/free-solid-svg-icons';
import { faExchange, faEye, faHeart, faStar } from '@fortawesome/free-solid-svg-icons';
import { useContext, useEffect } from 'react';
import { FormatPrice } from '../../Untils/CommonUntil';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { CartContext } from '../../Context/cartContext';
import CustomToast from '../../Untils/CustomToast';
import { useNavigate } from 'react-router-dom';

const Product = ({ product, flag = '' }) => {
    const dispatch = useDispatch();
    const auth = useSelector((state) => state.auth);
    const user = useSelector((state) => state.user);
    const { handleAddToCart } = useContext(CartContext);
    const sanitizeImageUrl = (url) => {
        if (!url) return default_product_image;
        const httpsIndex = url.indexOf('https://', 8);
        if (httpsIndex !== -1) return url.slice(httpsIndex);
        if (url.startsWith('/')) return `https://localhost:7110${url}`;
        return url;
    };

    const navigate = useNavigate();
    const handleOrder = (product) => {
        navigate('/order', {
        state: {
            products: [
                {
                    ...product,
                    quantity_order: 1, // hoặc số lượng bạn muốn
                    product_size: product.product_size || '',
                    product_color: product.product_color || '',
                },
            ],
            from_cart_yn: false,
            detail_yn: true,
        },
    });
    };

    return (
        // <div className={clsx('product')}>
        //     <NavLink to={`/product-detail/${product?.id}`} className={clsx('product-img')}>
        //         {product?.image ? <img src={product?.image} alt="" /> : <img src={default_product_image} alt="" />}

        //         <div className={clsx('product-label')}>
        //             {/* <span className={clsx('sale')}>-30%</span> */}
        //             {flag === 'NEW' ? (
        //                 <span className={clsx('new')}>MỚI</span>
        //             ) : flag === 'HOT' ? (
        //                 <span className={clsx('new')}>HOT</span>
        //             ) : (
        //                 <div></div>
        //             )}
        //         </div>
        //     </NavLink>

        //     <div className={clsx('product-body')}>
        //         <div className={clsx('product-image')}>
        //             <NavLink to={`/product-detail/${product?.id}`}>
        //                 <img src={sanitizeImageUrl(product?.image)} alt={product?.name} loading="lazy" />
        //             </NavLink>
        //         </div>
        //         <h3 className={clsx('product-name')}>
        //             <NavLink to={`/product-detail/${product?.id}`}>{product?.name}</NavLink>
        //         </h3>
        //         <h4 className={clsx('product-price')}>
        //             {product?.promotion_Price && product?.promotion_Price != 0 ? (
        //                 <>
        //                     <span>{FormatPrice(product?.promotion_Price, 'VNĐ')}</span>
        //                 </>
        //             ) : (
        //                 <div>
        //                     <span>{FormatPrice(product?.price, 'VNĐ')}</span>
        //                 </div>
        //             )}
        //         </h4>
        //     </div>
        //     {/* ----------------------------------------------- */}
        //     <div className={clsx('add-to-cart')}>
        //         <button
        //             onClick={() => handleAddToCart(product?.id, user?.cartId, 1, auth)}
        //             className={clsx('add-to-cart-btn')}
        //         >
        //             <FontAwesomeIcon icon={faShoppingCart} /> Thêm giỏ hàng
        //         </button>
        //     </div>
        // </div>
        <div className="product">
            <div className="product-img">
                <NavLink to={`/product-detail/${product?.id}`}>
                    <img
                        src={sanitizeImageUrl(product?.image)}
                        alt={product?.name}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = default_product_image;
                        }}
                        loading="lazy"
                    />
                    {flag === 'NEW' && (
                        <div className="product-label">
                            <span className="new">MỚI</span>
                        </div>
                    )}
                    {flag === 'HOT' && (
                        <div className="product-label">
                            <span className="hot">HOT</span>
                        </div>
                    )}
                </NavLink>
            </div>

            <div className="product-body">
                <h3 className="product-name">
                    <NavLink to={`/product-detail/${product?.id}`}>{product?.name}</NavLink>
                </h3>
                <h4 className="product-price">
                    {product?.promotion_Price && product?.promotion_Price !== 0 ? (
                        <span>{FormatPrice(product?.promotion_Price, 'VNĐ')}</span>
                    ) : (
                        <span>{FormatPrice(product?.price, 'VNĐ')}</span>
                    )}
                </h4>
            </div>

            <div className="add-to-cart">
                <button onClick={() => handleAddToCart(product?.id, user?.cartId, 1, auth)} className="add-to-cart-btn">
                    <FontAwesomeIcon icon={faShoppingCart} /> Thêm giỏ hàng
                </button>
            </div>
        </div>
    );
};

export default Product;
