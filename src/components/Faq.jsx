import React from 'react'

const faq = () => {
  return (
    <div>
      <div className="faq-container">
        <div className="faq-left">
            <h1>Frequenty Asked Questions</h1>
            <img src="/faq.png" alt="" />
           
        </div>
        <div className="faq-list">
              <div className="faq-item">
    <h3>What programs do you offer?</h3>
    <span>+</span>
  </div>

  <div className="faq-item">
    <h3>Do I need prior experience to join?</h3>
    <span>+</span>
  </div>

  

  <div className="faq-item open">
    <div className="top">
      <h3>How do I register for tournaments?</h3>
      <span>×</span>
    </div>
  </div>

  <div className="faq-item">
    <h3>Do you offer membership plans?</h3>
    <span>+</span>
  </div>

  <div className="faq-item">
    <h3>What happens in case of bad weather?</h3>
    <span>+</span>
  </div>

  <div className="faq-item">
    <h3>How can I contact support?</h3>
    <span>+</span>
  </div>
        </div>
      </div>
    </div>
  )
}

export default faq
