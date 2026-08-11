"use client";

export default function FooterNewsletter() {
  return (
    <div className="footer-block">
      <div className="footer-block-phone">
        <h3 className="footer-block-title">Hot Line</h3>

        <p className="phone-desc">Call Us toll Free</p>

        <p className="phone-light">(+123) 456 789 or (+123) 666 888</p>
      </div>

      <div className="footer-block-newsletter">
        <h3 className="footer-block-title">Subscription</h3>

        <p>Register now to get updates on promotions and coupons.</p>

        <form className="form_newsletter">
          <input
            type="email"
            placeholder="Enter your email address"
            className="newsletter-input form-control"
          />

          <button className="button_mini btn btn-gradient" type="submit">
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}
