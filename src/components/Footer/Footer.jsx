import React from "react";

const Footer = () => {
  return (
    <div>
      <div>
        <footer className="footer sm:footer-horizontal bg-black text-white p-10">
          <nav>
            <h6 className="footer-title text-white">CS — Ticket System</h6>
            <a className="link link-hover">
              Lorem Ipsum is simply dummy text of the <br /> printing and
              typesetting industry. Lorem <br /> Ipsum has been the industry's
              standard <br />
              dummy text ever since the 1500s, when an <br />
              unknown printer took a galley of type and <br /> scrambled it to
              make a type specimen book.
            </a>
          </nav>
          <nav>
            <h6 className="footer-title">Company</h6>
            <a className="link link-hover">About us</a>
            <a className="link link-hover">Our Mission</a>
            <a className="link link-hover">Contact Saled</a>
          </nav>
          <nav>
            <h6 className="footer-title">Services</h6>
            <a className="link link-hover">Products & Services</a>
            <a className="link link-hover">Customer Stories</a>
            <a className="link link-hover">Download Apps</a>
          </nav>
          <nav>
            <h6 className="footer-title">Information</h6>
            <a className="link link-hover">Privacy Policy</a>
            <a className="link link-hover">Terms & Conditions</a>
            <a className="link link-hover">Join Us</a>
          </nav>
          <nav>
            <h6 className="footer-title">Social Links</h6>
            <div className="flex">
              <a className="link link-hover">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-current text-white border rounded-full border-white"
                >
                  <path d="M18.244 2H21l-6.475 7.396L22 22h-6.748l-4.84-6.888L5 22H2.244l7.104-8.118L2 2h6.748l4.356 6.188L18.244 2zm-2.395 18h1.322L8.66 4h-1.3L15.849 20z" />
                </svg>
              </a>
              <p>@CS — Ticket System</p>
            </div>
            <div className="flex">
              <a className="link link-hover">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-current text-black-500"
                >
                  <path d="M19 0h-14C2.2 0 0 2.2 0 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5V5c0-2.8-2.2-5-5-5zM7.1 20.5H3.6V9h3.5v11.5zM5.3 7.6c-1.1 0-2-.9-2-2s.9-2 2-2c1.2 0 2.1.9 2.1 2s-.9 2-2.1 2zM20.5 20.5h-3.5v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7h-3.5V9h3.3v1.6h.1c.5-.9 1.8-1.8 3.7-1.8 4 0 4.7 2.6 4.7 5.9v5.8z" />
                </svg>
              </a>
              <p>@CS — Ticket System</p>
            </div>
            <div className="flex">
              <a className="link link-hover">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-current text-black-600"
                >
                  <path d="M9 8H6v4h3v12h5V12h3.6l.4-4h-4V6.3c0-.9.2-1.3 1.1-1.3H18V0h-3.8C10.6 0 9 1.6 9 4.6V8z" />
                </svg>
              </a>
              <p> @CS — Ticket System</p>
            </div>
            <div className="flex">
              <a className="link link-hover">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-current text-black-500"
                >
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>{" "}
              <p>support@cst.com</p>{" "}
            </div>
          </nav>
        </footer>
        <footer className="footer sm:footer-horizontal footer-center bg-black text-white p-4 border-t border-gray-700">
          <aside>
            <p>
              Copyright © {new Date().getFullYear()} - © 2025 CS — Ticket
              System. All rights reserved.
            </p>
          </aside>
        </footer>
      </div>
    </div>
  );
};

export default Footer;
