import './App.css'
import './components/components.css'
import { Counter } from './components/Counter'
import { TodoList } from './components/TodoList'
import { FormExample } from './components/FormExample'
import { ImageGallery } from './components/ImageGallery'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="profile-container">
          <div className="profile-image">
            <img 
              src="https://robohash.org/vishnu123?set=set5&size=200x200&bgset=bg1" 
              alt="Profile" 
              className="profile-img"
            />
          </div>
          <h1>Vishnu Priyan</h1>
          <h2>Software Developer</h2>
          <p className="tagline">Passionate about creating elegant solutions to complex problems</p>
        </div>
      </header>

      <section className="about" id="about">
        <h2 className="section-title">About Me</h2>
        <p>
          A dedicated software developer with expertise in modern web technologies.
          Focused on delivering high-quality, scalable solutions while continuously
          learning and adapting to new technologies.
        </p>
      </section>

      <section className="experience" id="experience">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">2015 - Present</div>
            <div className="timeline-content">
              <h3>Technical Lead Developer</h3>
              <h4>Tech Company Inc.</h4>
              <ul>
                <li>Led development of key features for enterprise applications</li>
                <li>Mentored junior developers and conducted code reviews</li>
                <li>Implemented CI/CD pipelines improving deployment efficiency</li>
              </ul>
            </div>
          </div>
          {/* Add more experience items as needed */}
        </div>
      </section>

      <section className="skills" id="skills">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Frontend</h3>
            <div className="skill-item">
              <span className="skill-name">React</span>
              <div className="skill-bar">
                <div className="skill-level" style={{ width: '90%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <span className="skill-name">JavaScript</span>
              <div className="skill-bar">
                <div className="skill-level" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
          {/* Add more skill categories */}
        </div>
      </section>

      <section className="projects" id="projects">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <h3>React Project</h3>
            <p>Description of the project goes here. Highlighting key features and technologies used.</p>
            <div className="project-tags">
              <span>React</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>
          </div>
          {/* Add more project cards */}
        </div>
      </section>

      <section className="react-examples" id="examples">
        <h2 className="section-title">React Examples</h2>
        <Counter />
        <TodoList />
        <FormExample />
        <ImageGallery />
      </section>

      <section className="contact" id="contact">
        <h2 className="section-title">Let's Connect</h2>
        <div className="contact-container">
          <div className="contact-form">
            <h3>Send me a message</h3>
            <form>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
                <span className="form-icon">👤</span>
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
                <span className="form-icon">✉️</span>
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" required rows="4"></textarea>
                <span className="form-icon">💭</span>
              </div>
              <button type="submit" className="submit-btn">
                Send Message
                <span className="btn-icon">→</span>
              </button>
            </form>
          </div>

          <div className="social-links-container">
            <h3>Connect with me</h3>
            <div className="social-grid">
              <a href="mailto:your.email@example.com" className="social-card email">
                <div className="social-icon">✉️</div>
                <h4>Email</h4>
                <p>your.email@example.com</p>
                <span className="hover-text">Send an email</span>
              </a>

              <a href="https://linkedin.com/in/yourprofile" target="_blank" className="social-card linkedin">
                <div className="social-icon">💼</div>
                <h4>LinkedIn</h4>
                <p>linkedin.com/in/yourprofile</p>
                <span className="hover-text">View LinkedIn Profile</span>
              </a>

              <a href="https://github.com/yourusername" target="_blank" className="social-card github">
                <div className="social-icon">💻</div>
                <h4>GitHub</h4>
                <p>github.com/yourusername</p>
                <span className="hover-text">Check out my repos</span>
              </a>

              <a href="https://facebook.com/yourprofile" target="_blank" className="social-card facebook">
                <div className="social-icon">👥</div>
                <h4>Facebook</h4>
                <p>facebook.com/yourprofile</p>
                <span className="hover-text">Connect on Facebook</span>
              </a>

              <a href="https://twitter.com/yourhandle" target="_blank" className="social-card twitter">
                <div className="social-icon">🐦</div>
                <h4>Twitter</h4>
                <p>@yourhandle</p>
                <span className="hover-text">Follow me on Twitter</span>
              </a>

              <a href="https://instagram.com/yourprofile" target="_blank" className="social-card instagram">
                <div className="social-icon">📸</div>
                <h4>Instagram</h4>
                <p>@yourprofile</p>
                <span className="hover-text">Follow on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
