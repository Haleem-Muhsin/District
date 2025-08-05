// Destination Data with Google Maps links, restaurants and stays
let currentDistrict = 'both';

const destinations = [
    {
        id: 0,
        name: "Thrissur Pooram",
        image: "https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Flarge-desktop%2Fcaparisoned-elephants-and-energetic-crowd-at-thrissur-pooram-celebrations-1728570496_5b57e06588032282095e.webp&w=1920&q=75",
        shortDesc: "Kerala's most spectacular temple festival with grand elephant processions.",
        longDesc: "Thrissur Pooram is the most colorful and spectacular temple festival in Kerala, celebrated annually at the Vadakkumnathan Temple in Thrissur. The festival features a magnificent display of caparisoned elephants, vibrant parasols, and electrifying percussion performances. The main attractions are the two rival groups (Paramekkavu and Thiruvambadi) competing with each other in displaying the most impressive collection of elephants, parasols, and fireworks. The festival reaches its crescendo with the famous 'Kudamattom' ceremony where parasols are exchanged rapidly atop the elephants to the rhythm of traditional percussion. The Pooram concludes with a spectacular fireworks display that lights up the night sky.",
        category: "cultural",
        altitude: "Sea level",
        climate: "Tropical",
        activities: "Festival viewing, Cultural performances, Photography",
        bestTime: "April-May (date varies annually)",
        mapLink: "https://www.google.com/maps?q=Vadakkumnathan+Temple",
        restaurants: [
            { name: "Pooram Special Food Court", cuisine: "Kerala Festival Cuisine" },
            { name: "Sree Krishna Cafe", cuisine: "Vegetarian Kerala" }
        ],
        stays: [
            { name: "Pooram View Hotel", type: "3-Star Hotel" },
            { name: "Temple Town Homestay", type: "Homestay" }
        ]
    },
    {
        id: 1,
        name: "Athirappilly Waterfalls",
        image: "https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Flarge-desktop%2Fathirappilly-thrissur-1728386577_575be728d7ab19e076d6.webp&w=1920&q=75",
        shortDesc: "Majestic waterfalls often called the 'Niagara of India'.",
        longDesc: "Athirappilly Waterfalls, located about 63km from Thrissur, is the largest waterfall in Kerala with water cascading down from a height of 80 feet. The waterfall is situated in the lush green Sholayar forest ranges and is often called the 'Niagara of India'. The surrounding rainforest is home to many endangered species and is a paradise for bird watchers. A short trek from Athirappilly leads to the equally beautiful Vazhachal Waterfalls. The area has been featured in several Indian films due to its breathtaking beauty. The best time to visit is immediately after the monsoon when the water flow is at its peak.",
        category: "nature",
        altitude: "150m above sea level",
        climate: "Tropical",
        activities: "Waterfall viewing, Trekking, Bird watching, Photography",
        bestTime: "June to December",
        mapLink: "https://www.google.com/maps?q=Athirappilly+Waterfalls",
        restaurants: [
            { name: "Waterfall View Restaurant", cuisine: "Multi-cuisine" },
            { name: "Rainforest Cafe", cuisine: "Light meals & beverages" }
        ],
        stays: [
            { name: "Rainforest Resort", type: "4-Star Resort" },
            { name: "Waterfall Retreat", type: "Eco Lodge" }
        ]
    },
    {
        id: 2,
        name: "Fort Kochi",
        image: "https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Flarge-desktop%2Ffort-kochi-1727493941_56d64b0f511882716463.webp&w=1920&q=75",
        shortDesc: "Historic seaside town with colonial architecture and Chinese fishing nets.",
        longDesc: "Fort Kochi is a charming seaside town with a rich colonial heritage evident in its architecture, churches, and streets. The iconic Chinese fishing nets lining the waterfront are a legacy of traders from the court of Kublai Khan. The area boasts several historical landmarks including St. Francis Church (where Vasco da Gama was originally buried), Santa Cruz Basilica, and the Dutch Palace. The Jew Town area with its spice markets and the 16th-century Paradesi Synagogue reflects Kochi's multicultural past. Fort Kochi is also known for its vibrant art scene with numerous galleries and the famous Kochi-Muziris Biennale.",
        category: "historical",
        altitude: "Sea level",
        climate: "Tropical coastal",
        activities: "Heritage walks, Chinese nets viewing, Art gallery visits",
        bestTime: "October to March",
        mapLink: "https://www.google.com/maps?q=Fort+Kochi",
        restaurants: [
            { name: "Oceanos Seafood", cuisine: "Seafood Specialties" },
            { name: "Kashi Art Cafe", cuisine: "Continental with local twist" }
        ],
        stays: [
            { name: "Fort Heritage Hotel", type: "Boutique Heritage Hotel" },
            { name: "Seaside Homestay", type: "Budget Homestay" }
        ]
    },
    {
        id: 3,
        name: "Marine Drive",
        image: "https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Fmobile%2Fmarine-drive-1720602497_bb24b834112fa8785858.webp&w=640&q=75",
        shortDesc: "Scenic waterfront promenade in the heart of Kochi.",
        longDesc: "Marine Drive is a picturesque promenade in Kochi built facing the backwaters. It's a popular hangout for locals and tourists alike, offering beautiful views of the sunset and the occasional passing ships. The walkway is lined with modern shopping malls, food outlets, and boat jetties. Evening boat cruises on the backwaters depart from here. The Rainbow Bridge and International Tourism Boat Jetty are notable landmarks. The area comes alive in the evenings with street performers, food stalls, and a lively atmosphere. It's an ideal place to experience Kochi's urban vibe while enjoying the natural beauty of the backwaters.",
        category: "modern",
        altitude: "Sea level",
        climate: "Tropical coastal",
        activities: "Evening strolls, Boat rides, Shopping, Dining",
        bestTime: "October to March (evenings)",
        mapLink: "https://www.google.com/maps?q=Marine+Drive+Kochi",
        restaurants: [
            { name: "Grand Hotel Restaurant", cuisine: "Multi-cuisine" },
            { name: "Waterfront Cafe", cuisine: "Continental & Indian" }
        ],
        stays: [
            { name: "Marine Plaza", type: "4-Star Hotel" },
            { name: "Harbour View Residency", type: "3-Star Hotel" }
        ]
    },
    {
        id: 4,
        name: "Vadakkumnathan Temple",
        image: "https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Fmobile%2Fvadakkumnathan-temple-1724428338_1effaab0639db5516a7b.webp&w=640&q=75",
        shortDesc: "Ancient Shiva temple and the venue of Thrissur Pooram.",
        longDesc: "Vadakkumnathan Temple is an ancient Hindu temple dedicated to Lord Shiva located in the heart of Thrissur city. The temple is a classic example of Kerala's architectural style with magnificent murals depicting scenes from the Mahabharata. The temple complex, spread over 9 acres, contains a Kuttambalam (traditional theater) and several subsidiary shrines. The temple is most famous as the venue of the annual Thrissur Pooram festival. According to legend, the temple was founded by Parasurama, the mythical creator of Kerala. The temple's serene atmosphere and architectural grandeur make it a must-visit spiritual and cultural landmark.",
        category: "historical",
        altitude: "Sea level",
        climate: "Tropical",
        activities: "Temple visit, Cultural experience, Photography",
        bestTime: "Year-round (avoid festival days for peaceful visit)",
        mapLink: "https://www.google.com/maps?q=Vadakkumnathan+Temple",
        restaurants: [
            { name: "Temple Bhojanashala", cuisine: "Traditional vegetarian" },
            { name: "Swamy's Cafe", cuisine: "South Indian snacks" }
        ],
        stays: [
            { name: "Temple View Inn", type: "Budget Hotel" },
            { name: "Heritage Mansion", type: "Boutique Stay" }
        ]
    },
    {
        id: 5,
        name: "Cherai Beach",
        image: "https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Fmobile%2Fcherai-beach-1720884111_5a474b8cda7fa1a7ef6b.webp&w=1080&q=75",
        shortDesc: "Beautiful golden beach near Kochi with calm waters.",
        longDesc: "Cherai Beach, located about 25km from Kochi city, is one of Kerala's most beautiful beaches with golden sands and calm waters. The beach is less crowded than other popular beaches in Kerala, offering a more peaceful experience. The unique feature of Cherai is that it's situated between the Arabian Sea and the backwaters, providing opportunities for both beach activities and backwater experiences. Dolphins can occasionally be spotted in the waters. The beach is lined with coconut groves and offers beautiful sunrise views. Nearby attractions include the Pallipuram Fort (one of the oldest European forts in India) and the Cherai Gowreeswara Temple.",
        category: "nature",
        altitude: "Sea level",
        climate: "Tropical coastal",
        activities: "Swimming, Sunbathing, Dolphin spotting, Backwater cruise",
        bestTime: "October to March",
        mapLink: "https://www.google.com/maps?q=Cherai+Beach",
        restaurants: [
            { name: "Beach Shack", cuisine: "Fresh seafood" },
            { name: "Coconut Grove", cuisine: "Kerala Cuisine" }
        ],
        stays: [
            { name: "Cherai Beach Resort", type: "4-Star Beach Resort" },
            { name: "Seashell Homestay", type: "Beachfront Homestay" }
        ]
    },
    {
        id: 6,
        name: "Lulu Mall",
        image: "https://www.keralatourism.org/images/enchanting_kerala/large/lulu_international_shopping_mall20131030135750_450_1.jpg",
        shortDesc: "India's largest shopping mall located in Kochi.",
        longDesc: "Lulu Mall in Kochi is India's largest shopping mall with over 225 outlets spread across 17 acres. The mall features international and Indian brands across fashion, electronics, home decor, and more. Entertainment options include a multiplex cinema, gaming zone, and a large food court offering cuisines from around the world. The mall's striking architecture includes a grand central atrium and a glass dome. Special attractions include an ice skating rink and a dedicated kids' play area. Lulu Mall represents modern Kochi's cosmopolitan character and is a popular destination for both shopping and leisure activities.",
        category: "modern",
        altitude: "Sea level",
        climate: "Air-conditioned",
        activities: "Shopping, Dining, Entertainment, Leisure",
        bestTime: "Year-round",
        mapLink: "https://www.google.com/maps?q=Lulu+Mall+Kochi",
        restaurants: [
            { name: "Food Carnival", cuisine: "Multi-cuisine food court" },
            { name: "The Coffee Bean & Tea Leaf", cuisine: "Cafe" }
        ],
        stays: [
            { name: "Lulu Bolgatty Hotel", type: "5-Star Hotel" },
            { name: "City Centre Residency", type: "Business Hotel" }
        ]
    },
    {
        id: 7,
        name: "Peechi-Vazhani Wildlife Sanctuary",
        image: "https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Fmobile%2Fpeechi-vazhani-wildlife-sanctuary-1721055340_97f207b638b39a159697.webp&w=1080&q=75",
        shortDesc: "Beautiful wildlife sanctuary near Thrissur with diverse flora and fauna.",
        longDesc: "Peechi-Vazhani Wildlife Sanctuary, located about 20km from Thrissur, is a beautiful protected area spread across 125 square kilometers. The sanctuary comprises dense tropical evergreen and semi-evergreen forests with a rich diversity of flora and fauna. Wildlife includes elephants, tigers, leopards, deer, and over 60 species of birds. The sanctuary offers boat rides on the Peechi Dam reservoir which provide excellent opportunities for wildlife spotting and bird watching. Several nature trails allow visitors to explore the forest. The sanctuary is an important watershed area feeding several rivers in central Kerala.",
        category: "nature",
        altitude: "50-900m above sea level",
        climate: "Tropical",
        activities: "Wildlife spotting, Bird watching, Nature walks, Boat rides",
        bestTime: "October to March",
        mapLink: "https://www.google.com/maps?q=Peechi+Vazhani+Wildlife+Sanctuary",
        restaurants: [
            { name: "Forest Canteen", cuisine: "Simple Kerala meals" }
        ],
        stays: [
            { name: "Forest Rest House", type: "Government Guest House" },
            { name: "Nature's Lap Homestay", type: "Eco Homestay" }
        ]
    }
];

// DOM Elements
const destinationsContainer = document.getElementById('destinationsContainer');
const filterButtons = document.querySelectorAll('.filter-btn');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const header = document.getElementById('header');
const destinationLinks = document.querySelectorAll('.destination-link');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Generate destination cards
    generateDestinationCards(destinations);
    
    // Add event listeners
    addEventListeners();
    
    // Initialize testimonial slider
    initTestimonialSlider();
});

// Generate destination cards
function generateDestinationCards(destinationsArray = destinations) {
    destinationsContainer.innerHTML = '';
    
    destinationsArray.forEach(destination => {
        const card = document.createElement('div');
        card.className = `destination-card ${destination.category}`;
        card.innerHTML = `
            <div class="card-image">
                <img src="${destination.image}" alt="${destination.name}">
            </div>
            <div class="card-content">
                <h3>${destination.name}</h3>
                <p>${destination.shortDesc}</p>
                <a href="${destination.mapLink}" target="_blank" class="map-link">
                    <i class="fas fa-map-marker-alt"></i> View on Map
                </a>
                <button class="btn view-details" data-id="${destination.id}">View Details</button>
            </div>
            <div class="card-badge">${destination.category.charAt(0).toUpperCase() + destination.category.slice(1)}</div>
        `;
        destinationsContainer.appendChild(card);
    });
    
    // Add event listeners to detail buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            showDestinationDetails(id);
        });
    });
}

// Show destination details
function showDestinationDetails(id) {
    const destination = destinations.find(dest => dest.id === parseInt(id));
    
    if (destination) {
        // Create modal-like overlay
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
        overlay.style.zIndex = '2000';
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.padding = '20px';
        overlay.style.overflowY = 'auto';
        
        // Create modal content
        const modalContent = document.createElement('div');
        modalContent.style.background = 'white';
        modalContent.style.maxWidth = '900px';
        modalContent.style.width = '100%';
        modalContent.style.borderRadius = '15px';
        modalContent.style.overflow = 'hidden';
        modalContent.style.position = 'relative';
        modalContent.style.animation = 'modalOpen 0.5s ease';
        modalContent.style.maxHeight = '90vh';
        modalContent.style.overflowY = 'auto';
        
        // Generate restaurants HTML
        let restaurantsHTML = '';
        destination.restaurants.forEach(restaurant => {
            restaurantsHTML += `
                <div style="margin-bottom: 10px;">
                    <div style="font-weight: 600;">${restaurant.name}</div>
                    <div style="font-size: 0.9rem; color: #666;">${restaurant.cuisine}</div>
                </div>
            `;
        });
        
        // Generate stays HTML
        let staysHTML = '';
        destination.stays.forEach(stay => {
            staysHTML += `
                <div style="margin-bottom: 10px;">
                    <div style="font-weight: 600;">${stay.name}</div>
                    <div style="font-size: 0.9rem; color: #666;">${stay.type}</div>
                </div>
            `;
        });
        
        modalContent.innerHTML = `
            <div style="background: var(--primary); padding: 25px; color: white; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 10;">
                <h3 style="font-size: 1.8rem; font-family: 'Playfair Display', serif;">${destination.name}</h3>
                <button class="close-modal" style="background: none; border: none; color: white; font-size: 2rem; cursor: pointer; transition: all 0.3s ease;">&times;</button>
            </div>
            <div style="padding: 30px; display: flex; gap: 30px; flex-wrap: wrap;">
                <div style="flex: 1; min-width: 300px; border-radius: 10px; overflow: hidden; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);">
                    <img src="${destination.image}" alt="${destination.name}" style="width: 100%; height: auto; display: block;">
                </div>
                <div style="flex: 1; min-width: 300px;">
                    <p style="margin-bottom: 20px; font-size: 1.1rem; line-height: 1.8;">${destination.longDesc}</p>
                    <div style="display: flex; gap: 15px; margin: 20px 0; flex-wrap: wrap;">
                        <div style="background: var(--light); padding: 12px 15px; border-radius: 8px; display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-mountain" style="color: var(--primary);"></i>
                            <span>Altitude: ${destination.altitude}</span>
                        </div>
                        <div style="background: var(--light); padding: 12px 15px; border-radius: 8px; display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-sun" style="color: var(--primary);"></i>
                            <span>Climate: ${destination.climate}</span>
                        </div>
                        <div style="background: var(--light); padding: 12px 15px; border-radius: 8px; display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-hiking" style="color: var(--primary);"></i>
                            <span>Activities: ${destination.activities}</span>
                        </div>
                        <div style="background: var(--light); padding: 12px 15px; border-radius: 8px; display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-calendar-alt" style="color: var(--primary);"></i>
                            <span>Best Time: ${destination.bestTime}</span>
                        </div>
                    </div>
                    
                    <div style="margin-top: 30px; display: flex; gap: 30px; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 250px;">
                            <h4 style="color: var(--primary); margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                                <i class="fas fa-utensils"></i> Nearby Restaurants
                            </h4>
                            ${restaurantsHTML}
                        </div>
                        <div style="flex: 1; min-width: 250px;">
                            <h4 style="color: var(--primary); margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                                <i class="fas fa-hotel"></i> Stay Facilities
                            </h4>
                            ${staysHTML}
                        </div>
                    </div>
                    
                    <div style="margin-top: 20px; display: flex; gap: 15px;">
                        <a href="${destination.mapLink}" target="_blank" class="btn" style="margin-top: 10px;">
                            <i class="fas fa-map-marker-alt"></i> Open in Google Maps
                        </a>
                        <a href="#contact" class="btn" style="margin-top: 10px; background: var(--secondary);">
                            <i class="fas fa-phone"></i> Contact for Booking
                        </a>
                    </div>
                </div>
            </div>
        `;
        
        overlay.appendChild(modalContent);
        document.body.appendChild(overlay);
        
        // Close modal
        const closeBtn = modalContent.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(overlay);
        });
        
        // Close when clicking outside
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                document.body.removeChild(overlay);
            }
        });
    }
}

// Add event listeners
function addEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            let filteredDestinations = destinations;
        
        // Apply district filter if on index page
            if (window.location.pathname.includes('thrissur.html')) {
                filteredDestinations = destinations.filter(dest => 
                    dest.id === 0 || dest.id === 1 || dest.id === 4 || dest.id === 7
                );
            } else if (window.location.pathname.includes('ernakulam.html')) {
                filteredDestinations = destinations.filter(dest => 
                    dest.id === 2 || dest.id === 3 || dest.id === 5 || dest.id === 6
                );
            }
        
            if (filter === 'all') {
                generateDestinationCards(filteredDestinations);
            } else {
                const categoryFiltered = filteredDestinations.filter(dest => dest.category === filter);
                generateDestinationCards(categoryFiltered);
            }
        });
    });
    
    // Footer destination links
    destinationLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const id = this.getAttribute('data-id');
            showDestinationDetails(id);
            
            // Scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
    
    // Menu toggle for mobile
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navLinks.classList.remove('active');
            }
        });
    });
}

// Initialize testimonial slider
function initTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.nav-dot');
    let currentSlide = 0;
    
    // Function to show a specific slide
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    // Add click events to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Auto slide every 5 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
}