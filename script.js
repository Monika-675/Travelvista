/* ==========================================
   TravelVista Script
   ========================================== */

// --------------------------------------------------
// 1. Tour Packages Data
// --------------------------------------------------
const tourPackages = [
    {
        id: 1,
        name: "Romantic Maldives Escape",
        destination: "Maldives",
        category: "honeymoon",
        image: "images/packages/honeymoon.jpg",
        description: "Indulge in a luxurious, romantic getaway in a private overwater villa surrounded by turquoise waters and white sand beaches.",
        price: 1899,
        rating: 4.9,
        reviews: 148,
        days: 5,
        nights: 4,
        badge: "Trending",
        itinerary: [
            { day: "Day 1: Arrival & Sunset Cruise", desc: "Arrive in Malé, speed boat transfer to the resort, check-in to your overwater villa, and enjoy a romantic sunset cruise with champagne." },
            { day: "Day 2: Spa & Candlelit Dinner", desc: "Pamper yourself with a couple's massage at the overwater spa. In the evening, enjoy a private candlelit beach dinner under the stars." },
            { day: "Day 3: Snorkeling & Marine Adventure", desc: "Explore vibrant coral reefs with a guided snorkeling safari. Encounter sea turtles, rays, and exotic fish." },
            { day: "Day 4: Island Picnic", desc: "Enjoy a private sandbank picnic on an uninhabited island, including gourmet lunch and swimming in private lagoons." },
            { day: "Day 5: Departure", desc: "Leisure morning, check-out, and speedboat transfer back to Malé International Airport for departure." }
        ],
        includes: ["Luxury Overwater Villa Accommodations", "All Inclusive Meals (Breakfast, Lunch, Dinner)", "Roundtrip Speedboat Transfers from Malé", "Complimentary Couple's Spa Treatment", "Guided Snorkeling & Sunset Cruise"],
        excludes: ["International Flight Tickets", "Optional Excursions & Water Sports", "Personal Expenses", "Travel Insurance"]
    },
    {
        id: 2,
        name: "Swiss Alps Adventure",
        destination: "Switzerland",
        category: "adventure",
        image: "images/packages/adventure.jpg",
        description: "Embark on an adrenaline-pumping journey through the majestic Swiss Alps, featuring hiking, paragliding, and scenic railway tours.",
        price: 2499,
        rating: 4.8,
        reviews: 95,
        days: 7,
        nights: 6,
        badge: "Best Seller",
        itinerary: [
            { day: "Day 1: Arrival in Interlaken", desc: "Arrive in Interlaken, the adventure capital. Check-in to your Alpine chalet and explore the town at leisure." },
            { day: "Day 2: Jungfraujoch Railway Journey", desc: "Ride the cogwheel train to the 'Top of Europe' (Jungfraujoch). Stand on the glacier and visit the Ice Palace." },
            { day: "Day 3: Paragliding & Lake Thun", desc: "Fly tandem over Interlaken for a bird's-eye view of lakes and peaks. Relax with a scenic boat cruise on Lake Thun in the afternoon." },
            { day: "Day 4: Hiking in Lauterbrunnen", desc: "Hike through the valley of 72 waterfalls. Take cable cars up to the car-free mountain village of Mürren." },
            { day: "Day 5: Grindelwald First Activities", desc: "Walk the Cliff Walk suspended over grinding heights. Ride the First Flyer zip line and First Glider." },
            { day: "Day 6: Lucerne Exploration", desc: "Travel to Lucerne. Walk the historic Chapel Bridge and hike Mount Pilatus for sweeping views." },
            { day: "Day 7: Farewell Zurich", desc: "Scenic transfer to Zurich airport for your flight home." }
        ],
        includes: ["6 Nights Boutique Chalet Accommodation", "Daily Buffet Breakfasts", "Swiss Travel Pass (Unlimited Trains & Cable Cars)", "Tandem Paragliding Experience", "Jungfraujoch Excursion Tickets"],
        excludes: ["Lunches and Dinners", "Personal Climbing Gear", "Flights", "Tips for Tour Guides"]
    },
    {
        id: 3,
        name: "Disneyland Orlando Magic",
        destination: "United States",
        category: "family",
        image: "images/packages/family.jpg",
        description: "Create unforgettable family memories with unlimited access to world-class theme parks, magical parades, and spectacular fireworks.",
        price: 1450,
        rating: 4.7,
        reviews: 210,
        days: 6,
        nights: 5,
        badge: "Family Pick",
        itinerary: [
            { day: "Day 1: Arrival & Welcome Dinner", desc: "Arrive in Orlando. Check-in to the resort. Enjoy a themed welcome dinner and character meet-and-greet." },
            { day: "Day 2: Magic Kingdom Park", desc: "Spend a full day exploring classic Disney rides, fairy tale castles, and the spectacular night fireworks show." },
            { day: "Day 3: Epcot & World Showcase", desc: "Explore global cultures, technology exhibits, and international cuisine. Fly around the world on Soarin'." },
            { day: "Day 4: Disney's Hollywood Studios", desc: "Step into Star Wars: Galaxy's Edge and ride Toy Story Mania. Watch live stunt shows." },
            { day: "Day 5: Animal Kingdom & Pandora", desc: "Discover wildlife safaris and enter the bioluminescent world of Avatar: Flight of Passage." },
            { day: "Day 6: Check-out & Water Park", desc: "Spend half-day at Typhoon Lagoon water park before departing to the airport." }
        ],
        includes: ["5 Nights Family Resort Accommodation", "4-Day Disney Park Hopper Tickets", "Daily Breakfast & Airport Shuttle Transfers", "FastPass/Lightning Lane VIP Setup", "Exclusive Character Dining Dinner"],
        excludes: ["Flight Fares", "Daily Lunches & Dinners", "Merchandise & Souvenirs"]
    },
    {
        id: 4,
        name: "Kyoto Heritage Tour",
        destination: "Japan",
        category: "international",
        image: "images/packages/culture.jpg",
        description: "Immerse yourself in traditional Japanese culture. Visit historic shrines, stroll bamboo forests, and witness a tea ceremony.",
        price: 1650,
        rating: 4.9,
        reviews: 180,
        days: 5,
        nights: 4,
        badge: "Cultural Tour",
        itinerary: [
            { day: "Day 1: Arrival & Gion Walking Tour", desc: "Arrive in Kyoto, check-in to a traditional Ryokan hotel. Evening walking tour through Gion, the geisha district." },
            { day: "Day 2: Golden Pavilion & Bamboo Grove", desc: "Visit Kinkaku-ji (Golden Pavilion). Head to Arashiyama to walk through the famous towering Bamboo Grove." },
            { day: "Day 3: Fushimi Inari & Tea Ceremony", desc: "Walk through the thousands of vermilion torii gates at Fushimi Inari Shrine. Participate in a traditional tea ceremony." },
            { day: "Day 4: Nara Day Trip", desc: "Take a day trip to Nara, Japan's ancient capital. Feed friendly wild deer at Nara Park and see the Great Buddha." },
            { day: "Day 5: Departure", desc: "Leisure morning shopping at Nishiki Market before transferring to Kansai International Airport." }
        ],
        includes: ["Traditional Ryokan Lodging with Futon Beds", "Daily Kaiseki Breakfasts", "English-Speaking Cultural Tour Guide", "Traditional Matcha Tea Ceremony Tickets", "Nara Day Trip Bullet Train Tickets"],
        excludes: ["Flights", "Nishiki Market food tastings", "Ryokan Dinner upgrade", "Personal Souvenirs"]
    },
    {
        id: 5,
        name: "Grand Canyon Explorer",
        destination: "United States",
        category: "domestic",
        image: "images/packages/domestic.jpg",
        description: "Discover the breathtaking beauty of the American West. Includes hiking along the rim and a thrilling helicopter tour.",
        price: 899,
        rating: 4.6,
        reviews: 74,
        days: 4,
        nights: 3,
        badge: "Hot Deal",
        itinerary: [
            { day: "Day 1: Arrival in Las Vegas & Drive", desc: "Arrive in Las Vegas, drive through Route 66 to Tusayan (Grand Canyon South Rim). Check-in to your resort." },
            { day: "Day 2: Rim Hiking & Mather Point Sunset", desc: "Spend the day hiking the Rim Trail. Watch a breathtaking sunset at Mather Point with panoramic canyon views." },
            { day: "Day 3: Helicopter Flyover & IMAX", desc: "Soar over the deepest parts of the canyon in a luxury helicopter. View the Grand Canyon IMAX film in the afternoon." },
            { day: "Day 4: Departure via Hoover Dam", desc: "Stop at the historic Hoover Dam for a photo session while returning to Las Vegas airport." }
        ],
        includes: ["3 Nights Hotel Accommodation near South Rim", "Daily Breakfasts", "Grand Canyon National Park Entrance Pass", "45-Minute Helicopter Tour", "Professional Tour Map & Guides"],
        excludes: ["Flights to Las Vegas", "Car Rental/Fuel Costs", "Meals not specified"]
    },
    {
        id: 6,
        name: "Imperial Rome & Venice Tour",
        destination: "Italy",
        category: "international",
        image: "images/destinations/rome.jpg",
        description: "Explore the ancient monuments of Rome before catching a fast train to Venice for a romantic gondola ride.",
        price: 2150,
        rating: 4.8,
        reviews: 130,
        days: 6,
        nights: 5,
        badge: "Best Seller",
        itinerary: [
            { day: "Day 1: Welcome to Rome", desc: "Arrive in Rome, airport transfer to hotel. Enjoy an evening walking tour of Trevi Fountain and Spanish Steps." },
            { day: "Day 2: Colosseum & Vatican Museums", desc: "Skip-the-line VIP tour of the Colosseum and Roman Forum. Visit Sistine Chapel and St. Peter's Basilica." },
            { day: "Day 3: High-speed Train to Venice", desc: "Board a first-class high-speed train to Venice. Check-in to your canal-side hotel and enjoy free time." },
            { day: "Day 4: Murano & Burano Islands", desc: "Private boat excursion to the glassblowing island of Murano and colorful houses of Burano." },
            { day: "Day 5: Gondola Serenade & St. Mark's", desc: "Tour St. Mark's Basilica. Wind down the day with a shared gondola ride playing traditional Italian music." },
            { day: "Day 6: Arrivederci Italia", desc: "Transfer to Venice Marco Polo Airport for flight home." }
        ],
        includes: ["5 Nights Boutique Hotel Accommodations", "Daily Italian Buffet Breakfasts", "Colosseum & Vatican Skip-the-line Tickets", "First-class Bullet Train ticket Rome to Venice", "Gondola Ride Experience"],
        excludes: ["City Tourist Taxes (payable at hotel)", "Lunch & Dinners", "Flight tickets"]
    }
];

// --------------------------------------------------
// 2. Global Elements & Page Detection
// --------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    // Header Scroll Effect
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Mobile Navigation Drawer Toggle
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("active");
            navLinks.classList.toggle("active");
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("active");
                navLinks.classList.remove("active");
            });
        });
    }

    // Set Active Link in Header based on current page
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const headerLinks = document.querySelectorAll(".nav-links a");
    headerLinks.forEach(link => {
        const linkPath = link.getAttribute("href");
        if (linkPath === currentPath) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // Initialize Page Specific Scripts
    if (document.querySelector(".hero-slider")) {
        initHomeSlider();
    }
    if (document.getElementById("packagesGrid")) {
        initPackagesPage();
    }
    if (document.getElementById("galleryGrid")) {
        initGalleryPage();
    }
    if (document.getElementById("contactForm")) {
        initContactPage();
    }
    if (document.getElementById("aboutStats")) {
        initAboutPage();
    }
});

// --------------------------------------------------
// 3. Home Page Image Slider
// --------------------------------------------------
function initHomeSlider() {
    const slides = document.querySelectorAll(".slide");
    const dotsContainer = document.getElementById("sliderDots");
    const prevBtn = document.getElementById("sliderPrev");
    const nextBtn = document.getElementById("sliderNext");
    let currentSlide = 0;
    let sliderInterval;

    if (!slides.length) return;

    // Create dots dynamically
    slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.classList.add("dot");
        dot.setAttribute("aria-label", `Slide ${index + 1}`);
        if (index === 0) dot.classList.add("active");
        dot.addEventListener("click", () => {
            goToSlide(index);
            resetAutoplay();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot");

    function goToSlide(index) {
        slides[currentSlide].classList.remove("active");
        dots[currentSlide].classList.remove("active");
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    if (prevBtn) prevBtn.addEventListener("click", () => { prevSlide(); resetAutoplay(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { nextSlide(); resetAutoplay(); });

    // Autoplay
    function startAutoplay() {
        sliderInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoplay() {
        clearInterval(sliderInterval);
        startAutoplay();
    }

    startAutoplay();
}

// --------------------------------------------------
// 4. About Page Statistics Counters
// --------------------------------------------------
function initAboutPage() {
    const statCards = document.querySelectorAll(".stat-number");
    
    // Quick Intersection Observer to animate counters when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const value = parseInt(target.getAttribute("data-count"), 10);
                animateCounter(target, value);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statCards.forEach(card => observer.observe(card));

    function animateCounter(element, targetValue) {
        let count = 0;
        const duration = 1500; // 1.5 seconds
        const speed = Math.ceil(targetValue / (duration / 30));
        const timer = setInterval(() => {
            count += speed;
            if (count >= targetValue) {
                element.textContent = targetValue + (element.textContent.includes("+") ? "+" : "");
                clearInterval(timer);
            } else {
                element.textContent = count + (element.textContent.includes("+") ? "+" : "");
            }
        }, 30);
    }
}

// --------------------------------------------------
// 5. Packages Page (Filtering, Searching, Modals & Booking)
// --------------------------------------------------
function initPackagesPage() {
    const grid = document.getElementById("packagesGrid");
    const searchInput = document.getElementById("searchInput");
    const filterPills = document.querySelectorAll(".filter-pill");
    
    let activeCategory = "all";
    let searchQuery = "";

    // 1. Initial Render
    renderPackages(tourPackages);

    // 2. Filter Button Clicks
    filterPills.forEach(pill => {
        pill.addEventListener("click", () => {
            filterPills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            activeCategory = pill.getAttribute("data-filter");
            applyFilterAndSearch();
        });
    });

    // 3. Search Inputs
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        applyFilterAndSearch();
    });

    function applyFilterAndSearch() {
        const filtered = tourPackages.filter(pkg => {
            const matchesCategory = activeCategory === "all" || pkg.category === activeCategory;
            const matchesSearch = pkg.name.toLowerCase().includes(searchQuery) || 
                                  pkg.destination.toLowerCase().includes(searchQuery) ||
                                  pkg.category.toLowerCase().includes(searchQuery);
            return matchesCategory && matchesSearch;
        });
        renderPackages(filtered);
    }

    function renderPackages(list) {
        grid.innerHTML = "";
        
        if (list.length === 0) {
            grid.innerHTML = `
                <div class="no-results">
                    <div class="no-results-icon">🔍</div>
                    <div class="no-results-text">No tour packages found.</div>
                    <p style="color: var(--text-secondary);">Please try another search or different category filter.</p>
                </div>
            `;
            return;
        }

        list.forEach(pkg => {
            const card = document.createElement("div");
            card.classList.add("package-card");
            card.innerHTML = `
                <div class="package-img-container">
                    <span class="package-badge ${pkg.category}">${pkg.badge}</span>
                    <img src="${pkg.image}" alt="${pkg.name}" class="package-image">
                    <span class="package-price-tag">$${pkg.price}</span>
                </div>
                <div class="package-body">
                    <div class="package-rating">
                        ★ ${pkg.rating.toFixed(1)} <span>(${pkg.reviews} reviews)</span>
                    </div>
                    <h3 class="package-title">${pkg.name}</h3>
                    <p class="package-desc">${pkg.description}</p>
                    <div class="package-meta">
                        <div class="package-meta-item">
                            <span>⏳</span> ${pkg.days} Days / ${pkg.nights} Nights
                        </div>
                        <div class="package-meta-item">
                            <span>📍</span> ${pkg.destination}
                        </div>
                    </div>
                    <div class="package-actions">
                        <button class="btn btn-outline view-details-btn" data-id="${pkg.id}">View Details</button>
                        <button class="btn btn-primary book-now-btn" data-id="${pkg.id}">Book Now</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        // Re-attach modal trigger event listeners to dynamic buttons
        attachModalEvents();
    }

    // Modal Control Setup
    const detailsModal = document.getElementById("detailsModal");
    const bookingModal = document.getElementById("bookingModal");
    const successModal = document.getElementById("successModal");

    function attachModalEvents() {
        // View Details Buttons
        document.querySelectorAll(".view-details-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const pkgId = parseInt(btn.getAttribute("data-id"), 10);
                const pkg = tourPackages.find(p => p.id === pkgId);
                if (pkg) openDetailsModal(pkg);
            });
        });

        // Book Now Buttons
        document.querySelectorAll(".book-now-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const pkgId = parseInt(btn.getAttribute("data-id"), 10);
                const pkg = tourPackages.find(p => p.id === pkgId);
                if (pkg) openBookingModal(pkg);
            });
        });
    }

    function openDetailsModal(pkg) {
        const modalContainer = detailsModal.querySelector(".modal-container");
        
        // Setup Modal markup
        modalContainer.innerHTML = `
            <button class="modal-close" id="closeDetailsModal">&times;</button>
            <div class="modal-header-img">
                <img src="${pkg.image}" alt="${pkg.name}">
            </div>
            <div class="modal-body">
                <span class="package-badge ${pkg.category}" style="position: static; display: inline-block; margin-bottom: 12px;">${pkg.badge}</span>
                <h2 class="modal-title">${pkg.name}</h2>
                <div class="modal-meta">
                    <span>⏳ ${pkg.days} Days / ${pkg.nights} Nights</span>
                    <span>📍 Destination: ${pkg.destination}</span>
                    <span>★ Rating: ${pkg.rating.toFixed(1)} (${pkg.reviews} reviews)</span>
                </div>
                
                <div class="modal-tabs">
                    <button class="modal-tab active" data-tab="overview">Overview</button>
                    <button class="modal-tab" data-tab="itinerary">Itinerary</button>
                    <button class="modal-tab" data-tab="inclusions">Inclusions & More</button>
                </div>
                
                <div class="tab-content">
                    <div class="tab-pane active" id="tab-overview">
                        <p style="margin-bottom: 20px; font-size: 1.05rem;">${pkg.description}</p>
                        <p style="color: var(--text-secondary);">Enjoy top-tier lodgings, customized itineraries, and the highest standards of safety and comfort throughout your journey. Experience the destination like a local with our experienced and friendly tour guide companions.</p>
                    </div>
                    
                    <div class="tab-pane" id="tab-itinerary">
                        <div class="itinerary-list">
                            ${pkg.itinerary.map(item => `
                                <div class="itinerary-day">
                                    <h4>${item.day}</h4>
                                    <p>${item.desc}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="tab-pane" id="tab-inclusions">
                        <div class="includes-excludes">
                            <div>
                                <h4 class="inc-exc-title">Price Includes</h4>
                                <ul class="inc-list">
                                    ${pkg.includes.map(inc => `<li>${inc}</li>`).join('')}
                                </ul>
                            </div>
                            <div>
                                <h4 class="inc-exc-title">Price Excludes</h4>
                                <ul class="exc-list">
                                    ${pkg.excludes.map(exc => `<li>${exc}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <div class="modal-footer-price">
                    Price Per Person
                    <span>$${pkg.price}</span>
                </div>
                <button class="btn btn-primary" id="bookFromDetails" data-id="${pkg.id}">Book This Tour</button>
            </div>
        `;

        detailsModal.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent body scroll

        // Tabs Toggle Logic
        const tabs = modalContainer.querySelectorAll(".modal-tab");
        const panes = modalContainer.querySelectorAll(".tab-pane");
        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                tabs.forEach(t => t.classList.remove("active"));
                panes.forEach(p => p.classList.remove("active"));
                tab.classList.add("active");
                const activeTabPane = modalContainer.querySelector(`#tab-${tab.getAttribute("data-tab")}`);
                activeTabPane.classList.add("active");
            });
        });

        // Close Button event
        modalContainer.querySelector("#closeDetailsModal").addEventListener("click", closeAllModals);

        // Book from details event
        modalContainer.querySelector("#bookFromDetails").addEventListener("click", () => {
            closeAllModals();
            setTimeout(() => openBookingModal(pkg), 350);
        });
    }

    function openBookingModal(pkg) {
        const selectedPkgInput = document.getElementById("bookPackage");
        const basePriceLabel = document.getElementById("basePriceLabel");
        
        if (selectedPkgInput) {
            selectedPkgInput.value = pkg.name;
            selectedPkgInput.setAttribute("data-price", pkg.price);
            basePriceLabel.textContent = `$${pkg.price} Per Person`;
        }

        // Reset previous form validation errors
        const bookingForm = document.getElementById("bookingForm");
        if (bookingForm) {
            bookingForm.reset();
            bookingForm.querySelectorAll(".form-group").forEach(g => g.classList.remove("has-error"));
        }

        bookingModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    // Modal Close triggers
    document.querySelectorAll(".modal-close").forEach(closeBtn => {
        closeBtn.addEventListener("click", closeAllModals);
    });

    document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) closeAllModals();
        });
    });

    // Close on ESC key
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeAllModals();
    });

    function closeAllModals() {
        detailsModal.classList.remove("active");
        bookingModal.classList.remove("active");
        successModal.classList.remove("active");
        document.body.style.overflow = ""; // Restore scrolling
    }

    // Form Submissions
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (validateBookingForm()) {
                const bookingData = {
                    name: document.getElementById("bookName").value.trim(),
                    email: document.getElementById("bookEmail").value.trim(),
                    phone: document.getElementById("bookPhone").value.trim(),
                    package: document.getElementById("bookPackage").value,
                    travelers: parseInt(document.getElementById("bookTravelers").value, 10),
                    date: document.getElementById("bookDate").value,
                    timestamp: new Date().toISOString()
                };

                // Storing in Local Storage
                let bookings = JSON.parse(localStorage.getItem("travelvista_bookings")) || [];
                bookings.push(bookingData);
                localStorage.setItem("travelvista_bookings", JSON.stringify(bookings));

                // Success screens
                closeAllModals();
                setTimeout(() => {
                    document.getElementById("successModalTitle").textContent = "Booking Confirmed!";
                    document.getElementById("successModalText").innerHTML = `
                        Thank you for choosing TravelVista, <strong>${bookingData.name}</strong>!<br>
                        Your booking for <strong>${bookingData.package}</strong> on <strong>${bookingData.date}</strong> has been successfully received. 
                        A confirmation receipt and detailed itinerary will be sent to <strong>${bookingData.email}</strong> shortly.
                    `;
                    successModal.classList.add("active");
                    document.body.style.overflow = "hidden";
                }, 400);
            }
        });
    }

    function validateBookingForm() {
        let isValid = true;
        const name = document.getElementById("bookName");
        const email = document.getElementById("bookEmail");
        const phone = document.getElementById("bookPhone");
        const travelers = document.getElementById("bookTravelers");
        const date = document.getElementById("bookDate");

        // Helper to mark errors
        const setError = (el, msg) => {
            const group = el.closest(".form-group");
            group.classList.add("has-error");
            group.querySelector(".form-error").textContent = msg;
            isValid = false;
        };

        const clearError = (el) => {
            el.closest(".form-group").classList.remove("has-error");
        };

        // Validate Full Name
        if (name.value.trim() === "") {
            setError(name, "Full Name is required.");
        } else if (name.value.trim().length < 3) {
            setError(name, "Name must be at least 3 characters long.");
        } else {
            clearError(name);
        }

        // Validate Email
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (email.value.trim() === "") {
            setError(email, "Email address is required.");
        } else if (!emailPattern.test(email.value.trim())) {
            setError(email, "Please enter a valid email address.");
        } else {
            clearError(email);
        }

        // Validate Phone Number
        const phonePattern = /^[0-9+\s-]{10,15}$/;
        if (phone.value.trim() === "") {
            setError(phone, "Phone Number is required.");
        } else if (!phonePattern.test(phone.value.trim())) {
            setError(phone, "Please enter a valid phone number (min 10 digits).");
        } else {
            clearError(phone);
        }

        // Validate Travelers count
        const numTravelers = parseInt(travelers.value, 10);
        if (isNaN(numTravelers) || numTravelers < 1) {
            setError(travelers, "Number of travelers must be at least 1.");
        } else if (numTravelers > 25) {
            setError(travelers, "For groups larger than 25, please contact our support team directly.");
        } else {
            clearError(travelers);
        }

        // Validate Travel Date (Must be in future)
        if (date.value === "") {
            setError(date, "Travel date is required.");
        } else {
            const selectedDate = new Date(date.value);
            const today = new Date();
            today.setHours(0,0,0,0);
            if (selectedDate <= today) {
                setError(date, "Travel date must be in the future.");
            } else {
                clearError(date);
            }
        }

        return isValid;
    }
}

// --------------------------------------------------
// 6. Gallery Page Lightbox Carousel
// --------------------------------------------------
function initGalleryPage() {
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxDesc = document.getElementById("lightboxDesc");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    if (!galleryItems.length || !lightbox) return;

    let currentIndex = 0;
    const galleryData = Array.from(galleryItems).map(item => ({
        src: item.querySelector("img").getAttribute("src"),
        title: item.querySelector(".gallery-hover-title").textContent,
        desc: item.querySelector(".gallery-hover-tag").textContent
    }));

    galleryItems.forEach((item, index) => {
        item.addEventListener("click", () => {
            currentIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        updateLightboxContent();
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function updateLightboxContent() {
        const item = galleryData[currentIndex];
        lightboxImg.setAttribute("src", item.src);
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.desc;
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % galleryData.length;
        updateLightboxContent();
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
        updateLightboxContent();
    }

    if (prevBtn) prevBtn.addEventListener("click", prevImage);
    if (nextBtn) nextBtn.addEventListener("click", nextImage);

    // Lightbox Modal Close triggers
    const closeBtn = lightbox.querySelector(".modal-close");
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            lightbox.classList.remove("active");
            document.body.style.overflow = "";
        });
    }

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove("active");
            document.body.style.overflow = "";
        }
    });

    // Arrow Key Navigation
    window.addEventListener("keydown", (e) => {
        if (lightbox.classList.contains("active")) {
            if (e.key === "ArrowRight") nextImage();
            if (e.key === "ArrowLeft") prevImage();
            if (e.key === "Escape") {
                lightbox.classList.remove("active");
                document.body.style.overflow = "";
            }
        }
    });
}

// --------------------------------------------------
// 7. Contact Page Validation & Leaflet Map
// --------------------------------------------------
function initContactPage() {
    const contactForm = document.getElementById("contactForm");
    const successModal = document.getElementById("successModal");

    // Form Submission Validation
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (validateContactForm()) {
                const contactData = {
                    name: document.getElementById("contactName").value.trim(),
                    email: document.getElementById("contactEmail").value.trim(),
                    phone: document.getElementById("contactPhone").value.trim(),
                    subject: document.getElementById("contactSubject").value.trim(),
                    message: document.getElementById("contactMessage").value.trim(),
                    timestamp: new Date().toISOString()
                };

                // Save contact submission in Local Storage
                let contacts = JSON.parse(localStorage.getItem("travelvista_contacts")) || [];
                contacts.push(contactData);
                localStorage.setItem("travelvista_contacts", JSON.stringify(contacts));

                // Success Modal Display
                contactForm.reset();
                document.getElementById("successModalTitle").textContent = "Message Sent!";
                document.getElementById("successModalText").innerHTML = `
                    Thank you, <strong>${contactData.name}</strong>!<br>
                    Your message regarding <strong>"${contactData.subject}"</strong> has been successfully dispatched. 
                    Our travel coordinators will review your query and contact you within 24 business hours at <strong>${contactData.email}</strong>.
                `;
                successModal.classList.add("active");
                document.body.style.overflow = "hidden";
            }
        });
    }

    function validateContactForm() {
        let isValid = true;
        const name = document.getElementById("contactName");
        const email = document.getElementById("contactEmail");
        const phone = document.getElementById("contactPhone");
        const subject = document.getElementById("contactSubject");
        const message = document.getElementById("contactMessage");

        const setError = (el, msg) => {
            const group = el.closest(".form-group");
            group.classList.add("has-error");
            group.querySelector(".form-error").textContent = msg;
            isValid = false;
        };

        const clearError = (el) => {
            el.closest(".form-group").classList.remove("has-error");
        };

        // Name field
        if (name.value.trim() === "") {
            setError(name, "Your Full Name is required.");
        } else if (name.value.trim().length < 3) {
            setError(name, "Name must be at least 3 characters.");
        } else {
            clearError(name);
        }

        // Email field
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (email.value.trim() === "") {
            setError(email, "Your Email address is required.");
        } else if (!emailPattern.test(email.value.trim())) {
            setError(email, "Please enter a valid email address.");
        } else {
            clearError(email);
        }

        // Phone field
        const phonePattern = /^[0-9+\s-]{10,15}$/;
        if (phone.value.trim() === "") {
            setError(phone, "Your Phone Number is required.");
        } else if (!phonePattern.test(phone.value.trim())) {
            setError(phone, "Please enter a valid phone number (min 10 digits).");
        } else {
            clearError(phone);
        }

        // Subject field
        if (subject.value.trim() === "") {
            setError(subject, "A message subject is required.");
        } else if (subject.value.trim().length < 5) {
            setError(subject, "Subject must be at least 5 characters.");
        } else {
            clearError(subject);
        }

        // Message field
        if (message.value.trim() === "") {
            setError(message, "Your message content cannot be empty.");
        } else if (message.value.trim().length < 15) {
            setError(message, "Message must be at least 15 characters long.");
        } else {
            clearError(message);
        }

        return isValid;
    }

    // Modal Close trigger inside Contact
    const successClose = successModal.querySelector(".modal-close");
    if (successClose) {
        successClose.addEventListener("click", () => {
            successModal.classList.remove("active");
            document.body.style.overflow = "";
        });
    }
    successModal.addEventListener("click", (e) => {
        if (e.target === successModal) {
            successModal.classList.remove("active");
            document.body.style.overflow = "";
        }
    });

    // Initialize Leaflet Map (New York Mock HQ)
    // Latitude: 40.730610, Longitude: -73.935242
    try {
        const map = L.map('map').setView([40.7128, -74.0060], 14);

        // Add Map Tile Layer (OpenStreetMap dark carto theme is extremely premium)
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);

        // Custom Marker
        L.marker([40.7128, -74.0060]).addTo(map)
            .bindPopup('<b>TravelVista HQ</b><br>450 Park Avenue South, New York, NY')
            .openPopup();
    } catch (e) {
        console.error("Leaflet.js failed to load: ", e);
    }
}
