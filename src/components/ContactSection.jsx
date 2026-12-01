import { useState } from 'react';
import { Send, CheckCircle2, Mail, MapPin, Building2 } from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  email: '',
  organization: '',
  scope: 'Civic & Cultural',
  brief: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info">
            <div className="section-eyebrow">Start a Conversation</div>
            <h2 className="section-heading">
              Ready to build something
              <br />
              extraordinary?
            </h2>
            <p className="contact__lead">
              Share your site parameters, timeline, or architectural vision. Our principal
              engineers respond within two business days with initial feasibility notes.
            </p>

            <div className="contact__details">
              <div className="contact__detail">
                <Mail size={18} />
                <div>
                  <span className="contact__detail-label">New Commissions</span>
                  <span className="contact__detail-value">studio@atriowings.com</span>
                </div>
              </div>
              <div className="contact__detail">
                <MapPin size={18} />
                <div>
                  <span className="contact__detail-label">Headquarters</span>
                  <span className="contact__detail-value">1100 Erieside Ave, Cleveland, OH</span>
                </div>
              </div>
              <div className="contact__detail">
                <Building2 size={18} />
                <div>
                  <span className="contact__detail-label">Regional Studios</span>
                  <span className="contact__detail-value">Toronto · Zurich · Copenhagen</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact__card">
            {submitted ? (
              <div className="contact__success">
                <CheckCircle2 size={40} className="contact__success-icon" />
                <h3>Inquiry Received</h3>
                <p>
                  Thank you, <strong>{form.name}</strong>. Our <strong>{form.scope}</strong> team
                  has logged your brief and will follow up at <strong>{form.email}</strong>.
                </p>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  Submit Another Brief
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label className="form-field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Elena Vance"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </label>
                  <label className="form-field">
                    <span>Work Email *</span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="elena@company.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span>Organization</span>
                    <input
                      type="text"
                      name="organization"
                      placeholder="Civic Development Group"
                      value={form.organization}
                      onChange={handleChange}
                    />
                  </label>
                  <label className="form-field">
                    <span>Project Sector</span>
                    <select name="scope" value={form.scope} onChange={handleChange}>
                      <option value="Civic & Cultural">Civic &amp; Cultural</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Infrastructure">Infrastructure</option>
                      <option value="Modular Systems">Modular Systems</option>
                    </select>
                  </label>
                </div>

                <label className="form-field">
                  <span>Project Brief</span>
                  <textarea
                    name="brief"
                    rows="4"
                    placeholder="Tell us about location, target footprint, and desired timeline..."
                    value={form.brief}
                    onChange={handleChange}
                  />
                </label>

                <button type="submit" className="btn btn-primary contact__submit">
                  Send Project Brief
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
