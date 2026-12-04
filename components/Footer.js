
/*
 * Author: Ngor
 * Date: December 4, 2026
 * Description:
 * This component creates the footer for the IMR website.
 * It uses company and contact information as inputs.
 * It organizes the information into separate sections.
 * It displays contact details and copyright information.
 * The output is a reusable website footer.
 */

export default function Footer() {
  return (
    <footer className="footer" id="contact">

      {/* Company information */}
      <div>
        <h3>Internet Movies Rental Company</h3>
        <p>Your destination for movie rentals.</p>
      </div>

      {/* Contact information */}
      <div>
        <h3>Contact Us</h3>
        <p>Email: support@imr.example</p>
        <p>Phone: 403-555-0100</p>
        <p>Calgary, Alberta, Canada</p>
      </div>

      {/* Copyright information */}
      <div className="copyright">
        <p>© 2026 IMR. All rights reserved.</p>
      </div>

    </footer>
  );
}
