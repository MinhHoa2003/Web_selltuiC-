import './About.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteRight } from '@fortawesome/free-solid-svg-icons';
import CountUp from 'react-countup';

const About = () => {
    return (
        <>
            {/* About Section Begin */}
            <section className="about spad">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="about__pic">
                                <img style={{ width: '100%', border: '1px solid' }} src="https://res.cloudinary.com/hoahien/image/upload/v1758558481/download_1_y2snya.jpg"
  alt="About Us" />
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <div className="about__item">
                                <h4>Về Chúng Tôi</h4>
                                <p>
                                    Chúng tôi là thương hiệu chuyên cung cấp túi xách thời trang với sứ mệnh mang đến
                                    những sản phẩm không chỉ đẹp về thiết kế mà còn bền bỉ theo thời gian.
                                </p>
                                <p>
                                    Các sản phẩm tại cửa hàng được tuyển chọn kỹ lưỡng từ những nhà sản xuất uy tín
                                    trong và ngoài nước, bao gồm nhiều dòng túi như: túi xách công sở, túi đeo chéo, túi
                                    tote, balo thời trang và túi unisex. Mỗi thiết kế đều được chọn lọc dựa trên xu
                                    hướng thời trang hiện đại, chất liệu bền đẹp và tính ứng dụng cao trong cuộc sống
                                    hàng ngày.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <div className="about__item">
                                <h4>Chúng Tôi Làm Gì</h4>
                                <p>
                                    Chúng tôi chuyên cung cấp các dòng túi xách thời trang đa dạng như túi đeo chéo, túi
                                    xách tay, túi tote, balo và túi unisex, phù hợp cho nhiều phong cách và nhu cầu sử
                                    dụng. Bên cạnh việc phân phối sản phẩm chất lượng, chúng tôi còn tư vấn lựa chọn túi
                                    phù hợp theo vóc dáng, mục đích sử dụng và xu hướng thời trang.
                                </p>
                                <p>
                                    Ngoài ra, chúng tôi thường xuyên chia sẻ mẹo phối đồ, cách bảo quản túi xách và cập
                                    nhật xu hướng túi mới nhất để giúp khách hàng luôn tự tin với phong cách của mình.
                                    Dịch vụ chăm sóc khách hàng và hậu mãi tận tâm cũng là một trong những giá trị cốt
                                    lõi mà chúng tôi cam kết mang đến cho bạn.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <div className="about__item">
                                <h4>Vì Sao Chọn Chúng Tôi</h4>
                                <p>
                                    Chúng tôi cam kết mang đến những mẫu túi xách thời trang chính hãng, được chọn lọc
                                    kỹ lưỡng về chất liệu, thiết kế và độ bền. Mỗi sản phẩm đều có nguồn gốc rõ ràng, đi
                                    kèm chính sách bảo hành minh bạch và hỗ trợ đổi trả linh hoạt.
                                </p>
                                <p>
                                    Giá cả cạnh tranh, nhiều chương trình ưu đãi hấp dẫn theo mùa và trong các dịp đặc
                                    biệt. Chúng tôi hỗ trợ giao hàng toàn quốc nhanh chóng và đảm bảo sản phẩm đến tay
                                    khách hàng trong tình trạng tốt nhất.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* About Section End */}

            {/* Testimonial Section Begin */}
            <section className="testimonial">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 p-0">
                            <div className="testimonial__text">
                                <FontAwesomeIcon className="icon_quotations" icon={faQuoteRight} />

                                <p>
                                    “Tan ca ghé cà phê hay đi dạo phố cuối tuần? Chỉ cần một chiếc túi xách nhỏ gọn và
                                    thời trang bên mình, bạn đã sẵn sàng cho mọi cuộc hẹn mà không cần quay về nhà thay
                                    đồ – phong cách luôn theo bạn mọi lúc, mọi nơi!”
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-6 p-0">
                            <div className="testimonial__pic">
                                <img className="set-bg" src="https://res.cloudinary.com/hoahien/image/upload/v1753124622/download_5_yr0ck0.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Testimonial Section End */}

            {/* Counter Section Begin */}
            <section className="counter spad">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="counter__item">
                                <div className="counter__item__number">
                                    <h2 className="cn_num">
                                        <CountUp end={102} start={0} duration={3} />
                                    </h2>
                                </div>
                                <span>
                                    Khách <br />
                                    hàng
                                </span>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="counter__item">
                                <div className="counter__item__number">
                                    <h2 className="cn_num">
                                        <CountUp start={0} end={30} duration={3} />
                                    </h2>
                                </div>
                                <span>
                                    Tổng số
                                    <br />
                                    Danh mục
                                </span>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="counter__item">
                                <div className="counter__item__number">
                                    <h2 className="cn_num">
                                        <CountUp start={0} end={102} duration={3} />
                                    </h2>
                                </div>
                                <span>
                                    Quốc <br />
                                    Gia
                                </span>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-6">
                            <div className="counter__item">
                                <div className="counter__item__number">
                                    <h2 className="cn_num">
                                        <CountUp start={0} end={98} suffix=" %" duration={3} />
                                    </h2>
                                </div>
                                <span>
                                    Khách hàng <br />
                                    Hài lòng
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Counter Section End */}
        </>
    );
};

export default About;
