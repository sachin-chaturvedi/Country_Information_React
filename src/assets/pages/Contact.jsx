import "../../App.css";

export const Contact = () => {
  const handleFormSubit = (formData) => {
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
  };

  return (
    <section className="section-contact">
        <div className="Ctitle" >
            <h2 className="container-title">Contact Us</h2>
        </div>
      <div className="contact-wrapper ">
        <form action={handleFormSubit}>
          <span>Enter the Name</span>
          <input
             className="INman"
            type="text"
            required
            autoComplete="false"
            placeholder="Enter Your name"
            name="username"
          />

          <input
            type="email"
             className="INman"
            placeholder="Enter you email"
            name="email"
            required
            autoComplete="false"
          />

          <textarea
             className="INman"
            rows="10"
            placeholder="Enter your message"
            name="message"
            required
            autoComplete="false"
          ></textarea>

          <button  className="INman" type="submit" value="send">
            Send
          </button>
        </form>
      </div>
    </section>
  );
};
