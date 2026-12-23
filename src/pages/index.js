import React from 'react'
import '../styles/home.scss'
import Layout from '../components/layout'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { faPaperPlane, faCircleInfo, faBarsStaggered, faExternalLink, faTimes } from '@fortawesome/free-solid-svg-icons';



class IndexPage extends React.Component {
    constructor(props) {
        super(props);
        this.state = { infoOpen: false, workOpen: false };
    }

    handleInfoClick = () => {
        this.setState({ infoOpen: !this.state.infoOpen, workOpen: false });
    }


    handleWorkClick = () => {
        this.setState({ workOpen: !this.state.workOpen, infoOpen: false });
    }

    render() {
        return (
          <Layout>
            <div className="home-wrapper">
              <div className="container">
                <div id="main">
                  <div className="col content animate__animated animate__fadeIn animate__slow">
                    <div className="name">
                      <h1>Andrew Dibb</h1>
                      <h4>Staff Engineer</h4>
                    </div>
                    <div
                      className={
                        'text-block-wrapper info-wrapper ' +
                        (this.state.infoOpen ? 'show-text-block' : '')
                      }
                    >
                      <button
                        className={
                          'icon info ' +
                          (this.state.infoOpen ? 'show-text-block' : '')
                        }
                        onClick={this.handleInfoClick}
                        aria-label="Toggle Info"
                      >
                        <FontAwesomeIcon
                          icon={!this.state.infoOpen ? faCircleInfo : faTimes}
                        />
                      </button>
                      <section className="text-block animate__animated animate__fadeIn">
                        <p>
                          Hello! I’m Andrew Dibb, a staff engineer based in
                          Nashville, TN. My roots are in frontend, and I work
                          across the stack to turn complex problems into clean,
                          usable experiences. I’m a
                          self-starter, always learning, and care a lot about
                          doing solid work with good people. Feel free to reach
                          out if you’d like to work together or just say hello.
                        </p>
                      </section>
                    </div>
                    <div
                      className={
                        'text-block-wrapper work-wrapper ' +
                        (this.state.workOpen ? 'show-text-block' : '')
                      }
                    >
                      <button
                        className={'icon work'}
                        onClick={this.handleWorkClick}
                        aria-label="Toggle Work"
                      >
                        <FontAwesomeIcon
                          icon={
                            !this.state.workOpen ? faBarsStaggered : faTimes
                          }
                        />
                      </button>
                      <section className="text-block animate__animated animate__fadeIn">
                        <h4>Currently:</h4>
                        <h2>Single Inc.</h2>
                        <p>
                          Staff engineer leading product initiatives from
                          requirements and technical design through rollout,
                          across Angular and Preact frontends and Java/Spring Boot
                          services. I also own frontend architecture and mentor
                          other engineers.
                          <br />
                          <a
                            href="https://single.xyz"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            See the product
                          </a>
                          .
                        </p>
                        <div class="resume-block">
                          <a
                            href="https://drive.google.com/file/d/0B7T-FgaP1kHeQXg4YUJWYVlhYms/view?usp=sharing&resourcekey=0-hbrSWZUO_TQkOI_JxX-KQQ"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span>View my full résumé</span>
                            <FontAwesomeIcon icon={faExternalLink} size="xs" />
                          </a>
                        </div>
                      </section>
                    </div>
                    <a
                      className="icon linkedIn"
                      href="https://www.linkedin.com/in/adibb/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <FontAwesomeIcon icon={faLinkedinIn} />
                    </a>
                    {/* <a className="icon instagram" href="https://www.instagram.com/andrewdibb/" target="_blank" rel="noopener noreferrer">
                                    <FontAwesomeIcon icon={faInstagram} />
                                </a> */}
                    <a
                      className="icon paper-plane"
                      href="mailto:andrewdibb@gmail.com"
                      aria-label="Email"
                    >
                      <FontAwesomeIcon icon={faPaperPlane} />
                    </a>
                  </div>
                  {/* <div className="col image animate__animated animate__fadeInRight">
                                <div className="main-image"></div>
                            </div> */}
                </div>
              </div>
            </div>
          </Layout>
        )
    }
}

export const Head = () => <title>Andrew Dibb | Home</title>

export default IndexPage
