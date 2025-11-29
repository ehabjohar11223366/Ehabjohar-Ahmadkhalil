function Contact() {
  return (
    <div className="container page-padding">
      <h1 className="page-section-title">Contact Us</h1>
      <form className="contact-form">
        <input className="contact-input" type="text" placeholder="Name" />
        <input className="contact-input" type="email" placeholder="Email" />
        <textarea className="contact-input" placeholder="Message"></textarea>
        <button className="contact-button" type="submit">Send</button>
      </form>
    </div>
  );
}

export default Contact;