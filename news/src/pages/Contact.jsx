export default function Contact() {
  return (
    <div className="page-container">
      <h2>Contact Us</h2>

      <form className="news-form">
        <input placeholder="Your Name" />
        <input placeholder="Email" />
        <textarea rows="4" placeholder="Message" />
        <button type="button">Send Message</button>
      </form>
    </div>
  );
}
