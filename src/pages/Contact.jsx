import { useState } from 'react'
import PageIntro from '../components/PageIntro.jsx'

const phone = '8208185884'
const email = 'khajuddinsayyad38@gmail.com'
const address = 'Yewlewadi, Pansare Nagar Colony A, Kondhwa, Pune, Maharashtra, India'
const mapsUrl = 'https://maps.google.com/?q=Yewlewadi,+Pansare+Nagar+Colony+A,+Kondhwa,+Pune,+Maharashtra,+India'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`French door enquiry from ${formData.get('name')}`)
    const body = encodeURIComponent(`Name: ${formData.get('name')}\nPhone: ${formData.get('phone')}\nEmail: ${formData.get('email')}\n\nProject details:\n${formData.get('message')}`)
    setSubmitted(true)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <main className="route-page contact-page">
      <PageIntro eyebrow="CONTACT GOODLUCK ENTERPRISES" title={<>Let's talk about<br /><em>your doorway.</em></>} copy="Contact our Pune team to discuss galvanized steel French doors and your project requirements." />
      <section className="contact-route section-pad"><div className="contact-route-details"><span className="eyebrow">REACH OUR TEAM</span><h2>Good conversations<br />start <em>here.</em></h2><div className="contact-route-links"><a href={`tel:+91${phone}`}><small>PHONE</small><strong>+91 {phone}</strong><span>↗</span></a><a href={`mailto:${email}`}><small>EMAIL</small><strong>{email}</strong><span>↗</span></a><a href={mapsUrl} target="_blank" rel="noreferrer"><small>ADDRESS</small><strong>{address}</strong><span>↗</span></a></div><a className="whatsapp-link" href={`https://wa.me/91${phone}?text=${encodeURIComponent('Hello GOODLUCK ENTERPRISES, I would like to enquire about your galvanized steel French doors.')}`} target="_blank" rel="noreferrer"><span>◉</span> Enquire on WhatsApp <b>↗</b></a></div>
        <form className="contact-form contact-route-form" onSubmit={handleSubmit}><div className="form-heading"><span>PROJECT ENQUIRY</span><span>01 / 01</span></div><label>Your name<input name="name" type="text" placeholder="Name" autoComplete="name" minLength="2" required /></label><div className="form-row"><label>Phone number<input name="phone" type="tel" placeholder="+91 00000 00000" autoComplete="tel" pattern="[0-9+() -]{8,16}" title="Enter a valid phone number" required /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label></div><label>Project details<textarea name="message" placeholder="Tell us about the door or space you have in mind" rows="4" minLength="10" required /></label><button className="button button-dark form-submit" type="submit">Send enquiry <span>↗</span></button>{submitted && <p className="form-success" role="status">Your email app should open with the enquiry details ready to send. You can also contact us by phone or WhatsApp.</p>}<small className="form-note">Your details are prepared in an email to GOODLUCK ENTERPRISES. Nothing is sent until you confirm it in your email app.</small></form>
      </section>
      <section className="contact-map"><iframe title="Map to GOODLUCK ENTERPRISES in Kondhwa, Pune" src="https://maps.google.com/maps?q=Yewlewadi%2C%20Pansare%20Nagar%20Colony%20A%2C%20Kondhwa%2C%20Pune%2C%20Maharashtra%2C%20India&t=&z=13&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a className="map-location" href={mapsUrl} target="_blank" rel="noreferrer"><span>GOODLUCK ENTERPRISES</span><strong>Kondhwa, Pune ↗</strong></a></section>
    </main>
  )
}

export default Contact