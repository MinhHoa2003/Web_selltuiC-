import './Footer.scss';
import logo from '../../assets/imgs/logo-Photoroom.png';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faMapMarkerAlt, faPhone, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { faFedora, faGuilded  } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
    return (
        <footer className="modern-footer">
            <div className="footer-container">
                <div className="footer-grid">
                    {/* Logo and About Section */}
                    <div className="footer-column logo-section">
                        <NavLink to="/" className="footer-logo">
                            <img style={{ filter: 'invert(1)' }} width={180} src={logo} alt="BagStudio Logo" />
                        </NavLink>
                        <p className="footer-about">
                            Thương hiệu túi xách cao cấp – nơi hội tụ của đẳng cấp, phong cách và sự tinh tế trong từng
                            chi tiết.
                        </p>
                    </div>

                    {/* Contact Information */}
                    <div className="footer-column contact-section">
                        <h3 className="footer-heading">Thông tin liên hệ</h3>
                        <ul className="contact-list">
                            <li>
                                <FontAwesomeIcon icon={faMapMarkerAlt} className="contact-icon" />
                                <span>
                                    79 Nguyễn Hoàng
                                    <br />
                                    Mai Dịch, Cầu Giấy, Hà Nội
                                </span>
                            </li>
                            <li>
                                <FontAwesomeIcon icon={faPhone} className="contact-icon" />
                                <span>+84 0961389606</span>
                            </li>
                            <li>
                                <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
                                <span>dhbagstore.official@gmail.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-column links-section">
                        <h3 className="footer-heading">Hỗ trợ dịch vụ</h3>
                        <ul className="footer-links">
                            <li>
                                <NavLink to="/about-us">
                                    <FontAwesomeIcon icon={faShieldHalved} /> Chính sách bảo mật
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/search">
                                    <FontAwesomeIcon icon={faFedora} /> Chính sách dịch vụ
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/search">
                                    <FontAwesomeIcon icon={faGuilded } /> Quy chế hoạt động
                                </NavLink>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-column socials-section">
                        <h3 className="footer-heading">Theo dõi chúng tôi</h3>
                        <div className="social-icons">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                            >
                                <FontAwesomeIcon icon={faFacebookF} />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                            >
                                <FontAwesomeIcon icon={faInstagram} />
                            </a>
                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                            >
                                <FontAwesomeIcon icon={faYoutube} />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Twitter"
                            >
                                <FontAwesomeIcon icon={faTwitter} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
