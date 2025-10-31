'use client';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Navigation */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.5rem 5%',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: 'white'
          }}>❤️</div>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>LifeLink</span>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#features" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Features</a>
          <a href="#how-it-works" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>How It Works</a>
          <a href="#contact" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        padding: '6rem 5%',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: 'bold',
          marginBottom: '1.5rem',
          lineHeight: '1.2',
          textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
        }}>
          Every Drop Counts,<br />Every Donor Matters
        </h1>
        <p style={{
          fontSize: '1.25rem',
          maxWidth: '700px',
          margin: '0 auto 3rem',
          lineHeight: '1.8',
          opacity: '0.95'
        }}>
          Connect blood donors with patients in need. Join our community and help save lives with just a few clicks.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            padding: '1rem 2.5rem',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Become a Donor
          </button>
          <button style={{
            padding: '1rem 2.5rem',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            background: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            border: '2px solid white',
            borderRadius: '50px',
            cursor: 'pointer',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => {
            e.target.style.background = 'white';
            e.target.style.color = '#667eea';
          }}
          onMouseOut={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.2)';
            e.target.style.color = 'white';
          }}
          >
            Find Blood
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          marginTop: '5rem',
          maxWidth: '900px',
          margin: '5rem auto 0'
        }}>
          {[
            { number: '10,000+', label: 'Active Donors' },
            { number: '5,000+', label: 'Lives Saved' },
            { number: '100+', label: 'Partner Hospitals' }
          ].map((stat, i) => (
            <div key={i} style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              padding: '2rem',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{stat.number}</div>
              <div style={{ opacity: '0.9' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{
        padding: '5rem 5%',
        background: 'white',
        color: '#333'
      }}>
        <h2 style={{
          fontSize: '2.5rem',
          textAlign: 'center',
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 'bold'
        }}>Why Choose LifeLink?</h2>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#666', marginBottom: '4rem' }}>
          We make blood donation simple, safe, and accessible for everyone
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {[
            {
              icon: '🔍',
              title: 'Quick Search',
              description: 'Find compatible blood donors near you in seconds with our advanced matching system'
            },
            {
              icon: '🔔',
              title: 'Instant Alerts',
              description: 'Get real-time notifications when someone needs your blood type in your area'
            },
            {
              icon: '🏥',
              title: 'Hospital Network',
              description: 'Connected with 100+ verified hospitals and blood banks for secure donations'
            },
            {
              icon: '🎯',
              title: 'Smart Matching',
              description: 'AI-powered matching ensures the right donor reaches the right patient quickly'
            },
            {
              icon: '📊',
              title: 'Track Impact',
              description: 'See the lives you\'ve touched and your donation history in your personal dashboard'
            },
            {
              icon: '🔒',
              title: 'Privacy First',
              description: 'Your personal information is encrypted and shared only with your consent'
            }
          ].map((feature, i) => (
            <div key={i} style={{
              padding: '2rem',
              background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
              borderRadius: '20px',
              transition: 'transform 0.3s',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>{feature.title}</h3>
              <p style={{ color: '#555', lineHeight: '1.6' }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" style={{
        padding: '5rem 5%',
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      }}>
        <h2 style={{
          fontSize: '2.5rem',
          textAlign: 'center',
          marginBottom: '1rem',
          color: '#333',
          fontWeight: 'bold'
        }}>How It Works</h2>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#555', marginBottom: '4rem' }}>
          Three simple steps to start saving lives
        </p>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '3rem',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          {[
            {
              step: '1',
              title: 'Register',
              description: 'Sign up with your basic information and blood type. It takes less than 2 minutes.'
            },
            {
              step: '2',
              title: 'Get Matched',
              description: 'Our system finds the best matches when someone needs your blood type nearby.'
            },
            {
              step: '3',
              title: 'Save Lives',
              description: 'Donate at a nearby hospital or blood bank and track your impact.'
            }
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2rem',
              background: 'white',
              padding: '2rem',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                fontWeight: 'bold',
                color: 'white',
                flexShrink: 0
              }}>{item.step}</div>
              <div>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontWeight: 'bold', color: '#333' }}>{item.title}</h3>
                <p style={{ color: '#666', lineHeight: '1.6', fontSize: '1.1rem' }}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '5rem 5%',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        textAlign: 'center',
        color: 'white'
      }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>Ready to Make a Difference?</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: '0.95' }}>
          Join thousands of donors who are saving lives every day
        </p>
        <button style={{
          padding: '1.2rem 3rem',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          background: 'white',
          color: '#667eea',
          border: 'none',
          borderRadius: '50px',
          cursor: 'pointer',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          transition: 'transform 0.2s'
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          Get Started Now
        </button>
      </section>

      {/* Footer */}
      <footer id="contact" style={{
        padding: '3rem 5%',
        background: '#2d3748',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem'
            }}>❤️</div>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>LifeLink</span>
          </div>
          <p style={{ opacity: '0.8', maxWidth: '600px', margin: '0 auto' }}>
            Connecting blood donors with those in need. Together, we save lives.
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <a href="#" style={{ color: 'white', textDecoration: 'none', opacity: '0.8' }}>About Us</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none', opacity: '0.8' }}>Privacy Policy</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none', opacity: '0.8' }}>Terms of Service</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none', opacity: '0.8' }}>Contact</a>
        </div>
        <div style={{ opacity: '0.6', fontSize: '0.9rem' }}>
          © 2024 LifeLink. All rights reserved. Saving lives, one donation at a time.
        </div>
      </footer>
    </div>
  );
}
