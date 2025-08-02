import { useState } from 'react'
import Aurora from './components/Aurora'
import ShinyText from './components/ShinyText'
import SplitText from './components/SplitText'
import SpotlightCard from './components/SpotlightCard'
import Particles from './components/Particles'
import Dock from './components/Dock'
import ScrollReveal from './components/ScrollReveal'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedCat, setSelectedCat] = useState(null)

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  const openCatProfile = (cat) => {
    setSelectedCat(cat)
  }

  const closeCatProfile = () => {
    setSelectedCat(null)
  }

  const dockItems = [
    {
      icon: '🏠',
      label: 'Home',
      onClick: () => scrollToSection('home')
    },
    {
      icon: '🐱',
      label: 'Our Cats',
      onClick: () => scrollToSection('cats')
    },
    {
      icon: '☕',
      label: 'Menu',
      onClick: () => scrollToSection('menu')
    },
    {
      icon: '🎉',
      label: 'Events',
      onClick: () => scrollToSection('events')
    },
    {
      icon: '📍',
      label: 'Visit Us',
      onClick: () => scrollToSection('visit')
    },
  ]

  const catData = [
    {
      id: 1,
      name: "Whiskers",
      breed: "Maine Coon",
      age: "3 years",
      gender: "Male",
      personality: "Gentle giant who loves belly rubs and afternoon naps",
      fullDescription: "Whiskers is our resident gentle giant with a heart as big as his fluffy coat. This magnificent Maine Coon has been with us for over a year and has become the unofficial greeter of our cafe. He loves meeting new people and has a special talent for sensing when someone needs a comforting purr. Whiskers enjoys lounging in sunny spots and is always ready for a good chin scratch.",
      likes: ["Belly rubs", "Sunny windowsills", "Greeting visitors", "Tuna treats"],
      adoptionStatus: "Available for adoption",
      specialNeeds: "None - perfectly healthy!",
      story: "Whiskers came to us from a local shelter where he had been waiting for his forever home for months. Despite his size, he's incredibly gentle and has never used his claws inappropriately. He gets along wonderfully with other cats and would make a perfect addition to any loving family.",
      image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop&crop=face",
      gallery: [
        "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=400&fit=crop"
      ]
    },
    {
      id: 2,
      name: "Luna",
      breed: "Russian Blue",
      age: "2 years",
      gender: "Female",
      personality: "Playful and loves chasing laser pointers",
      fullDescription: "Luna is our resident acrobat with stunning silver-blue fur that shimmers in the cafe lighting. She's incredibly intelligent and loves interactive play. Luna has mastered the art of the perfect pounce and can often be found performing impressive leaps between cat trees. She's social but selective about her human friends, preferring those who appreciate her playful nature.",
      likes: ["Laser pointers", "Feather toys", "High perches", "Interactive puzzles"],
      adoptionStatus: "Available for adoption",
      specialNeeds: "Needs an active household with plenty of playtime",
      story: "Luna was found as a stray kitten in a local park. She was shy at first but has blossomed into a confident, playful cat. Her intelligence shines through in how quickly she learns new games and tricks. She would thrive in a home with someone who enjoys interactive play sessions.",
      image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=400&fit=crop&crop=face",
      gallery: [
        "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1551717743-49959800b1f6?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&h=400&fit=crop"
      ]
    },
    {
      id: 3,
      name: "Mochi",
      breed: "Scottish Fold",
      age: "4 years",
      gender: "Male",
      personality: "Calm and enjoys quiet cuddles",
      fullDescription: "Mochi is the zen master of our cafe, with his distinctive folded ears and round, wise eyes. He has a calming presence that seems to soothe both cats and humans alike. Mochi prefers quiet corners where he can observe the world with his thoughtful gaze. He's the perfect lap cat and has an almost therapeutic purr that melts away stress.",
      likes: ["Quiet cuddles", "Soft blankets", "Gentle pets", "Classical music"],
      adoptionStatus: "Available for adoption",
      specialNeeds: "Prefers a calm, quiet environment",
      story: "Mochi came to us when his elderly owner could no longer care for him. He was well-loved and it shows in his gentle, trusting nature. He's looking for a peaceful home where he can continue to be the calm, loving companion he was born to be. He would be perfect for someone seeking a low-maintenance, affectionate friend.",
      image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&h=400&fit=crop&crop=face",
      gallery: [
        "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=600&h=400&fit=crop"
      ]
    },
    {
      id: 4,
      name: "Ginger",
      breed: "Orange Tabby",
      age: "1 year",
      gender: "Female",
      personality: "Energetic kitten who loves to explore",
      fullDescription: "Ginger is our bundle of orange energy, bringing joy and laughter to everyone she meets. This young tabby has an insatiable curiosity about the world and approaches every day as a new adventure. She's incredibly social and loves being the center of attention. Her playful antics and adorable chirping sounds make her a favorite among our younger visitors.",
      likes: ["Exploring new places", "Playing with toys", "Meeting new people", "Climbing adventures"],
      adoptionStatus: "Available for adoption",
      specialNeeds: "Needs a patient family who can handle kitten energy",
      story: "Ginger was rescued as a tiny kitten from a construction site. She was bottle-fed by our volunteers and has grown into a confident, outgoing young cat. Her rescue story has made her incredibly resilient and adaptable. She would do well in almost any loving home and would especially enjoy a family with children who can match her energy level.",
      image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&h=400&fit=crop&crop=face",
      gallery: [
        "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1571566882372-1598d88abd90?w=600&h=400&fit=crop"
      ]
    },
    {
      id: 5,
      name: "Shadow",
      breed: "Black Domestic Shorthair",
      age: "5 years",
      gender: "Male",
      personality: "Mysterious and independent, but incredibly loyal",
      fullDescription: "Shadow is our handsome black panther with golden eyes that seem to hold ancient wisdom. He's selective about his friendships but once he bonds with someone, he's incredibly loyal. Shadow enjoys quiet observation and has a regal presence that commands respect. He's the perfect companion for someone who appreciates a cat with depth and character.",
      likes: ["Quiet observation", "High perches", "Loyal companionship", "Evening cuddles"],
      adoptionStatus: "Available for adoption",
      specialNeeds: "Needs time to warm up to new people",
      story: "Shadow spent his early years as a stray, which made him cautious but incredibly street-smart. He came to us through a TNR program but proved to be too social for outdoor life. He's learned to trust again and is looking for a patient person who will appreciate his unique personality and give him the time he needs to open up.",
      image: "https://images.unsplash.com/photo-1561948955-570b270e7c36?w=400&h=400&fit=crop&crop=face",
      gallery: [
        "https://images.unsplash.com/photo-1561948955-570b270e7c36?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1571566882372-1598d88abd90?w=600&h=400&fit=crop"
      ]
    },
    {
      id: 6,
      name: "Buttercup",
      breed: "Calico",
      age: "6 years",
      gender: "Female",
      personality: "Sweet and nurturing, the mother figure of our group",
      fullDescription: "Buttercup is our beautiful calico with a heart full of love and a natural maternal instinct. She has the most gorgeous tri-colored coat and the sweetest disposition. Buttercup often takes new cats under her wing and has helped socialize many of our more timid residents. She's gentle, patient, and has an incredible ability to sense when someone needs comfort.",
      likes: ["Caring for others", "Gentle pets", "Sunny spots", "Peaceful environments"],
      adoptionStatus: "Available for adoption",
      specialNeeds: "Would love a home where she can be the only cat or with very gentle companions",
      story: "Buttercup came to us after her family moved and couldn't take her with them. Despite this heartbreak, she has remained sweet and loving. She's proven to be an excellent foster mom to kittens and has a special gift for helping scared cats feel safe. She deserves a forever home where she can be cherished for the special soul she is.",
      image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?w=400&h=400&fit=crop&crop=face",
      gallery: [
        "https://images.unsplash.com/photo-1513245543132-31f507417b26?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&h=400&fit=crop"
      ]
    }
  ]

  const menuItems = [
    {
      category: "☕ Coffee & Espresso",
      emoji: "☕",
      items: [
        {
          name: "Purrfect Latte",
          price: "$5.50",
          description: "Our signature house blend with velvety steamed milk and a delicate foam paw print",
          popular: true
        },
        {
          name: "Whiskers Cappuccino",
          price: "$4.75",
          description: "Rich double espresso topped with perfectly frothed milk and artistic cat foam art"
        },
        {
          name: "Tabby Cold Brew",
          price: "$4.25",
          description: "Smooth, slow-steeped cold brew coffee served over ice with a hint of vanilla"
        },
        {
          name: "Catnip Mocha",
          price: "$6.25",
          description: "Decadent chocolate and espresso blend with whipped cream (no actual catnip!)"
        },
        {
          name: "Sleepy Kitty Decaf",
          price: "$4.00",
          description: "Gentle decaf blend perfect for evening visits with our calm cats"
        }
      ]
    },
    {
      category: "🫖 Specialty Teas & Drinks",
      emoji: "🫖",
      items: [
        {
          name: "Chamomile Dreams",
          price: "$4.25",
          description: "Soothing chamomile tea blend, perfect for relaxing with our sleepy cats"
        },
        {
          name: "Ginger Spice Chai",
          price: "$4.75",
          description: "Warming spiced chai latte named after our energetic orange tabby"
        },
        {
          name: "Luna's Lavender Latte",
          price: "$5.25",
          description: "Calming lavender-infused latte with oat milk and a touch of honey"
        },
        {
          name: "Hot Chocolate Purr",
          price: "$4.50",
          description: "Rich hot chocolate topped with marshmallows and a sprinkle of cinnamon"
        }
      ]
    },
    {
      category: "🥐 Fresh Pastries & Treats",
      emoji: "🥐",
      items: [
        {
          name: "Cat Paw Croissants",
          price: "$3.50",
          description: "Buttery, flaky croissants shaped like adorable cat paws, baked fresh daily",
          popular: true
        },
        {
          name: "Tuna Melt Sandwich",
          price: "$8.95",
          description: "Fresh albacore tuna salad with melted cheese on artisan sourdough bread"
        },
        {
          name: "Catnip Cookies",
          price: "$2.75",
          description: "Sweet sugar cookies shaped like cats (catnip-free and human-approved!)"
        },
        {
          name: "Whiskers' Blueberry Muffins",
          price: "$4.25",
          description: "Fluffy muffins bursting with fresh blueberries and a crumbly top"
        },
        {
          name: "Salmon Bagel",
          price: "$9.50",
          description: "Everything bagel with cream cheese, smoked salmon, capers, and red onion"
        }
      ]
    },
    {
      category: "🍰 Sweet Indulgences",
      emoji: "🍰",
      items: [
        {
          name: "Buttercup's Cheesecake",
          price: "$6.50",
          description: "Creamy New York style cheesecake with seasonal fruit compote"
        },
        {
          name: "Chocolate Cat Cake",
          price: "$5.75",
          description: "Rich chocolate cake shaped like a sleeping cat, with chocolate ganache"
        },
        {
          name: "Lemon Meringue Tart",
          price: "$5.25",
          description: "Tangy lemon curd in a buttery tart shell topped with fluffy meringue"
        },
        {
          name: "Ice Cream Sundae",
          price: "$6.00",
          description: "Vanilla ice cream with your choice of toppings and whipped cream"
        }
      ]
    }
  ]

  return (
    <div className="app">
      {/* Floating Dock Navigation */}
      <Dock
        items={dockItems}
        magnification={80}
        baseItemSize={60}
        panelHeight={80}
      />

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="aurora-bg">
          <Aurora
            colorStops={["#ff6b35", "#fbbf24", "#f7f3e9"]}
            amplitude={1.2}
            blend={0.6}
          />
        </div>
        <div className="particles-bg">
          <Particles
            particleCount={150}
            particleColors={["#ff6b35", "#fbbf24", "#f7f3e9"]}
            moveParticlesOnHover={true}
            particleHoverFactor={0.5}
            speed={0.03}
            particleBaseSize={60}
          />
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span>🐾 Est. 2024 • Adoption Partner • Cat Sanctuary</span>
          </div>
          <h1 className="hero-title">
            <SplitText
              splitBy="words"
              delay={0.3}
              duration={0.8}
              animationType="slideIn"
            >
              Plaid Cat Cafe
            </SplitText>
          </h1>
          <p className="hero-subtitle">
            <SplitText
              splitBy="words"
              delay={0.20}
              duration={0.6}
              animationType="slideIn"
            >
            </SplitText>
            Where every cup of coffee comes with a side of purrs, and every visit helps a cat find their forever home

          </p>
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon">☕</span>
              <span>Artisan Coffee</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🐱</span>
              <span>Adoptable Cats</span>
            </div>
            <div className="feature">
              <span className="feature-icon">❤️</span>
              <span>Cozy Atmosphere</span>
            </div>
          </div>
          <div className="hero-buttons">
            <button className="cta-button primary" onClick={() => scrollToSection('cats')}>
              <span>🐾</span> Meet Our Cats
            </button>
            <button className="cta-button secondary" onClick={() => scrollToSection('menu')}>
              <span>☕</span> View Menu
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Cats Adopted</span>
            </div>
            <div className="stat">
              <span className="stat-number">6</span>
              <span className="stat-label">Resident Cats</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Love Guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <div className="nav-logo">🐱 Plaid Cat Cafe</div>
          <div className="nav-links">
            <a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a>
            <a href="#cats" className={activeSection === 'cats' ? 'active' : ''}>Our Cats</a>
            <a href="#menu" className={activeSection === 'menu' ? 'active' : ''}>Menu</a>
            <a href="#visit" className={activeSection === 'visit' ? 'active' : ''}>Visit Us</a>
          </div>
        </div>
      </nav>

      {/* Our Cats Section */}
      <section id="cats" className="cats-section">
        <div className="container">
          <ScrollReveal>
            <h2 className="section-title">
              <ShinyText text="Meet Our Furry Friends" speed={6} />
            </h2>
            <p className="section-subtitle">
              Each of our resident cats has a unique personality and story. They're all looking for their forever homes while bringing joy to our cafe visitors every day.
            </p>
          </ScrollReveal>
          <div className="cats-grid">
            {catData.map((cat, index) => (
              <ScrollReveal key={index} delay={index * 200}>
                <SpotlightCard className="cat-card" spotlightColor="rgba(255, 107, 53, 0.2)">
                  <div className="cat-image">
                    <img src={cat.image} alt={cat.name} />
                    <div className="adoption-badge">
                      {cat.adoptionStatus === "Available for adoption" ? "💚 Available" : "🏠 Adopted"}
                    </div>
                  </div>
                  <div className="cat-info">
                    <h3>{cat.name}</h3>
                    <p className="cat-breed">{cat.breed} • {cat.age} • {cat.gender}</p>
                    <p className="cat-personality">{cat.personality}</p>
                    <button
                      className="learn-more-btn"
                      onClick={() => openCatProfile(cat)}
                    >
                      Learn More About {cat.name}
                    </button>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cat Profile Modal */}
      {selectedCat && (
        <div className="modal-overlay" onClick={closeCatProfile}>
          <div className="cat-profile-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeCatProfile}>×</button>
            <div className="modal-content">
              <div className="cat-profile-header">
                <div className="cat-main-image">
                  <img src={selectedCat.image} alt={selectedCat.name} />
                </div>
                <div className="cat-basic-info">
                  <h2>{selectedCat.name}</h2>
                  <div className="cat-details">
                    <span className="detail-item">🐱 {selectedCat.breed}</span>
                    <span className="detail-item">🎂 {selectedCat.age}</span>
                    <span className="detail-item">⚧ {selectedCat.gender}</span>
                  </div>
                  <div className="adoption-status">
                    <span className={selectedCat.adoptionStatus === "Available for adoption" ? "available" : "adopted"}>
                      {selectedCat.adoptionStatus === "Available for adoption" ? "💚 Available for Adoption" : "🏠 Already Adopted"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="cat-profile-body">
                <div className="profile-section">
                  <h3>About {selectedCat.name}</h3>
                  <p>{selectedCat.fullDescription}</p>
                </div>

                <div className="profile-section">
                  <h3>What {selectedCat.name} Loves</h3>
                  <div className="likes-grid">
                    {selectedCat.likes.map((like, index) => (
                      <span key={index} className="like-tag">💝 {like}</span>
                    ))}
                  </div>
                </div>

                <div className="profile-section">
                  <h3>{selectedCat.name}'s Story</h3>
                  <p>{selectedCat.story}</p>
                </div>

                <div className="profile-section">
                  <h3>Special Notes</h3>
                  <p><strong>Special Needs:</strong> {selectedCat.specialNeeds}</p>
                </div>

                <div className="profile-section">
                  <h3>Photo Gallery</h3>
                  <div className="photo-gallery">
                    {selectedCat.gallery.map((photo, index) => (
                      <img key={index} src={photo} alt={`${selectedCat.name} photo ${index + 1}`} />
                    ))}
                  </div>
                </div>

                {selectedCat.adoptionStatus === "Available for adoption" && (
                  <div className="adoption-cta">
                    <h3>Interested in Adopting {selectedCat.name}?</h3>
                    <p>Contact us to learn more about our adoption process and schedule a meet-and-greet!</p>
                    <div className="adoption-buttons">
                      <button className="cta-button primary">💌 Contact About {selectedCat.name}</button>
                      <button className="cta-button secondary">📋 Adoption Application</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Menu Section */}
      <section id="menu" className="menu-section">
        <div className="container">
          <ScrollReveal>
            <h2 className="section-title">
              <ShinyText text="Cafe Menu" speed={5} />
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="menu-intro">
              <p>Our menu features artisan coffee, fresh pastries, and delicious treats - all served in the delightful company of our resident cats. Every purchase helps support our cat rescue mission!</p>
            </div>
          </ScrollReveal>
          <div className="menu-grid">
            {menuItems.map((category, index) => (
              <ScrollReveal key={index} delay={index * 150}>
                <SpotlightCard className="menu-category" spotlightColor="rgba(251, 191, 36, 0.2)">
                  <div className="category-header">
                    <span className="category-emoji">{category.emoji}</span>
                    <h3 className="category-title">{category.category}</h3>
                  </div>
                  <div className="menu-items">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className={`menu-item ${item.popular ? 'popular' : ''}`}>
                        <div className="item-header">
                          <span className="item-name">
                            {item.name}
                            {item.popular && <span className="popular-badge">⭐ Popular</span>}
                          </span>
                          <span className="item-price">{item.price}</span>
                        </div>
                        <p className="item-description">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
          <div className="menu-note">
            <p>💡 <strong>Cat Interaction Fee:</strong> $15/hour includes unlimited coffee refills and quality time with our adorable cats!</p>
          </div>
        </div>
      </section>

      {/* Events & Reservations Section */}
      <section id="events" className="events-section">
        <div className="container">
          <ScrollReveal>
            <h2 className="section-title">
              <SplitText
                splitBy="words"
                delay={0.1}
                duration={0.8}
                animationType="fadeUp"
              >
                Events & Reservations
              </SplitText>
            </h2>
            <p className="section-subtitle">
              <SplitText
                splitBy="words"
                delay={0.05}
                duration={0.6}
                animationType="slideIn"
              >
                Make your special moments even more memorable with our feline friends
              </SplitText>
            </p>
          </ScrollReveal>

          <div className="events-grid">
            <ScrollReveal delay={200}>
              <SpotlightCard className="event-card">
                <div className="event-icon">🎂</div>
                <h3>Birthday Parties</h3>
                <p>Celebrate your special day with our adorable cats! Perfect for kids and adults who love feline companionship.</p>
                <div className="event-features">
                  <div className="feature">✨ Private party area</div>
                  <div className="feature">🎈 Custom decorations</div>
                  <div className="feature">🍰 Birthday cake & treats</div>
                  <div className="feature">📸 Professional photos</div>
                  <div className="feature">🐱 Meet & greet with cats</div>
                </div>
                <div className="event-pricing">
                  <span className="price">Starting at $299</span>
                  <span className="duration">2-hour package</span>
                </div>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <SpotlightCard className="event-card">
                <div className="event-icon">💍</div>
                <h3>Private Events</h3>
                <p>Host intimate gatherings, proposals, or corporate events in our cozy, cat-filled atmosphere.</p>
                <div className="event-features">
                  <div className="feature">🏠 Entire cafe rental</div>
                  <div className="feature">🍽️ Catering options</div>
                  <div className="feature">🎵 Custom playlist</div>
                  <div className="feature">📋 Event planning</div>
                  <div className="feature">🐾 All cats included</div>
                </div>
                <div className="event-pricing">
                  <span className="price">Starting at $599</span>
                  <span className="duration">3-hour package</span>
                </div>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal delay={600}>
              <SpotlightCard className="event-card">
                <div className="event-icon">👥</div>
                <h3>Group Reservations</h3>
                <p>Perfect for team building, book clubs, or friend gatherings. Enjoy coffee and cats together!</p>
                <div className="event-features">
                  <div className="feature">👨‍👩‍👧‍👦 Groups of 8-15 people</div>
                  <div className="feature">☕ Group coffee service</div>
                  <div className="feature">🍪 Complimentary snacks</div>
                  <div className="feature">🎯 Team activities</div>
                  <div className="feature">🐱 Guided cat interactions</div>
                </div>
                <div className="event-pricing">
                  <span className="price">$35 per person</span>
                  <span className="duration">90-minute experience</span>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={800}>
            <div className="reservation-form-section">
              <h3>Make a Reservation</h3>
              <p>Ready to plan your perfect cat cafe experience? Fill out our reservation form and we'll get back to you within 24 hours!</p>

              <form className="reservation-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="event-type">Event Type</label>
                    <select id="event-type" name="eventType" required>
                      <option value="">Select an event type</option>
                      <option value="birthday">Birthday Party</option>
                      <option value="private">Private Event</option>
                      <option value="group">Group Reservation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="guest-count">Number of Guests</label>
                    <input type="number" id="guest-count" name="guestCount" min="1" max="30" required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="event-date">Preferred Date</label>
                    <input type="date" id="event-date" name="eventDate" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="event-time">Preferred Time</label>
                    <select id="event-time" name="eventTime" required>
                      <option value="">Select a time</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                      <option value="18:00">6:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input type="text" id="contact-name" name="contactName" required />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-email">Email</label>
                    <input type="email" id="contact-email" name="contactEmail" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-phone">Phone</label>
                    <input type="tel" id="contact-phone" name="contactPhone" required />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="special-requests">Special Requests</label>
                  <textarea
                    id="special-requests"
                    name="specialRequests"
                    rows="4"
                    placeholder="Tell us about any special requirements, dietary restrictions, or requests for your event..."
                  ></textarea>
                </div>

                <button type="submit" className="cta-button primary">
                  <span>🎉</span> Submit Reservation Request
                </button>
              </form>

              <div className="reservation-info">
                <div className="info-item">
                  <span className="info-icon">📞</span>
                  <div>
                    <strong>Call Us</strong>
                    <p>(555) 123-CATS</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">✉️</span>
                  <div>
                    <strong>Email Us</strong>
                    <p>events@plaidcatcafe.com</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">⏰</span>
                  <div>
                    <strong>Response Time</strong>
                    <p>Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Visit Us Section */}
      <section id="visit" className="visit-section">
        <div className="container">
          <ScrollReveal>
            <h2 className="section-title">
              <ShinyText text="Visit Us" speed={4} />
            </h2>
            <p className="section-subtitle">
              Come experience the magic of our cozy cat cafe! Enjoy premium coffee while making new feline friends in our warm, welcoming space.
            </p>
          </ScrollReveal>

          <div className="visit-content">
            <ScrollReveal delay={200}>
              <SpotlightCard className="visit-info" spotlightColor="rgba(247, 243, 233, 0.15)">
                <h3>📍 Location & Hours</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <h4>🏠 Address</h4>
                    <p>123 Whiskers Lane<br />Cozy Corner District<br />Cat City, CC 12345</p>
                  </div>
                  <div className="info-item">
                    <h4>🕒 Hours</h4>
                    <p><strong>Monday - Friday:</strong> 7am - 8pm<br />
                      <strong>Saturday - Sunday:</strong> 8am - 9pm<br />
                      <strong>Holidays:</strong> 9am - 6pm</p>
                  </div>
                  <div className="info-item">
                    <h4>📞 Contact</h4>
                    <p><strong>Phone:</strong> (555) CAT-CAFE<br />
                      <strong>Email:</strong> hello@plaidcatcafe.com<br />
                      <strong>Instagram:</strong> @plaidcatcafe</p>
                  </div>
                  <div className="info-item">
                    <h4>💰 Pricing</h4>
                    <p><strong>Cat Time:</strong> $15/hour<br />
                      <strong>Includes:</strong> Coffee refills<br />
                      <strong>Students:</strong> $12/hour with ID</p>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>

            <div className="visit-features">
              <ScrollReveal delay={400}>
                <SpotlightCard className="feature-card" spotlightColor="rgba(255, 107, 53, 0.15)">
                  <h3>🎯 What to Expect</h3>
                  <div className="expectations">
                    <div className="expectation">
                      <span className="expectation-icon">🐾</span>
                      <div>
                        <h4>Meet Our Cats</h4>
                        <p>Interact with 6 friendly, adoptable cats in our spacious play area</p>
                      </div>
                    </div>
                    <div className="expectation">
                      <span className="expectation-icon">☕</span>
                      <div>
                        <h4>Premium Coffee</h4>
                        <p>Enjoy artisan coffee and fresh pastries while you relax</p>
                      </div>
                    </div>
                    <div className="expectation">
                      <span className="expectation-icon">📚</span>
                      <div>
                        <h4>Cozy Atmosphere</h4>
                        <p>Free WiFi, comfortable seating, and a peaceful environment</p>
                      </div>
                    </div>
                    <div className="expectation">
                      <span className="expectation-icon">❤️</span>
                      <div>
                        <h4>Support Rescue</h4>
                        <p>Every visit helps support local cat rescue and adoption efforts</p>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>

              <ScrollReveal delay={600}>
                <SpotlightCard className="feature-card" spotlightColor="rgba(251, 191, 36, 0.15)">
                  <h3>📋 House Rules</h3>
                  <div className="rules">
                    <div className="rule">✅ Please sanitize hands before entering cat area</div>
                    <div className="rule">✅ Let cats approach you first - no chasing!</div>
                    <div className="rule">✅ Children under 12 must be supervised</div>
                    <div className="rule">✅ No outside food or drinks in cat area</div>
                    <div className="rule">✅ Flash photography is not allowed</div>
                    <div className="rule">✅ Please keep voices low for our sensitive cats</div>
                  </div>
                  <div className="booking-cta">
                    <h4>Ready to Visit?</h4>
                    <p>Walk-ins welcome, but reservations recommended for weekends!</p>
                    <button className="cta-button primary">📅 Book Your Visit</button>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Plaid Cat Cafe</h4>
              <p>Creating purrfect moments since 2024</p>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#">Instagram</a>
                <a href="#">Facebook</a>
                <a href="#">Twitter</a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Adopt Don't Shop</h4>
              <p>All our cats are available for adoption through local shelters</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Plaid Cat Cafe. Made with ❤️ and ReactBits</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App