import  './Footer.css'
import mail from "../../assets/mail.svg"

const Footer = () => {
    return (
        <footer className="container" id="contact">
            <div className="footer">
                <h2 className="footer__title">Contactáme</h2>
                <div className="footer__icoms">
                    <a href="#"className="fa-brands fa-facebook"></a>
                    <a href="#"className="fa-brands fa-x"></a>
                    <a href="#" className="fa-brands fa-github"></a>
                    <a href="#" className="fa-brands fa-whatsapp"></a>

                </div>
                <p className="footer__copy">Derechos Reservados &copy;</p>
            </div>
            <figure className="footer__img">
                <img src={mail} alt="contacto" className='Footer__picture'/>
            </figure>
        </footer>
    )
}

export default Footer