import React from "react";
import "./BlogPage.css";
const Footer = () => {
  return (
    <>
      <footer className="bp-footer">
        <div className="bp-container bp-footer__inner">
          <div className="bp-footer__brand">
            <div className="bp-brand">Olivia</div>
            <div className="bp-muted">
              Writing about building a creative career.
            </div>
          </div>

          <div className="bp-footer__cols">
            <div className="bp-footer__col">
              <div className="bp-footer__title">Pages</div>
              <a className="bp-footer__link" href="#">
                Home
              </a>
              <a className="bp-footer__link" href="#">
                Articles
              </a>
              <a className="bp-footer__link" href="#">
                About
              </a>
              <a className="bp-footer__link" href="#">
                Contact
              </a>
            </div>

            <div className="bp-footer__col">
              <div className="bp-footer__title">Contact</div>
              <a className="bp-footer__link" href="#">
                Email
              </a>
              <a className="bp-footer__link" href="#">
                Twitter
              </a>
              <a className="bp-footer__link" href="#">
                Instagram
              </a>
            </div>

            <div className="bp-footer__col">
              <div className="bp-footer__title">Legal</div>
              <a className="bp-footer__link" href="#">
                Privacy
              </a>
              <a className="bp-footer__link" href="#">
                Terms
              </a>
            </div>
          </div>
        </div>

        <div className="bp-container bp-footer__bottom">
          <div className="bp-muted">
            © {new Date().getFullYear()} Olivia. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
