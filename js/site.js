// js/site.js
(function () {
    'use strict';

    const PAW_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:-2px;"><path d="M12 12.2c-2.6 0-5.2 2.4-5.2 4.9 0 1.8 1.5 2.9 3.1 2.9.9 0 1.6-.4 2.1-.4s1.2.4 2.1.4c1.6 0 3.1-1.1 3.1-2.9 0-2.5-2.6-4.9-5.2-4.9z"/><ellipse cx="4.8" cy="10.2" rx="1.9" ry="2.4" transform="rotate(-18 4.8 10.2)"/><ellipse cx="9.2" cy="6.4" rx="1.9" ry="2.5" transform="rotate(-8 9.2 6.4)"/><ellipse cx="14.8" cy="6.4" rx="1.9" ry="2.5" transform="rotate(8 14.8 6.4)"/><ellipse cx="19.2" cy="10.2" rx="1.9" ry="2.4" transform="rotate(18 19.2 10.2)"/></svg>';

    const EC_SITE = {
        hotel: {
            name: 'E & C Hotel',
            tagline: 'Experience Ilocano Hospitality — Comfortable, pet-friendly stays inclusive of breakfast in Laoag City.',
            footerTagline: 'Experience Ilocano hospitality with comfortable airconditioned rooms, complimentary breakfast, wide parking space, and a dedicated Function Hall near Laoag International Airport and NWU.',
            address: 'Airport Road, Brgy. 47 Bengcag, Laoag City, Ilocos Norte (Near NWU)',
            phones: ['0947-470-2028', '0917-555-1238'],
            phone: '0947-470-2028 / 0917-555-1238',
            email: 'enchotelofficial@gmail.com',
            currency: '₱',
            logo: './images/ec_logo.png',
            logoFallback: './images/ec_logo_2.png',

            // === CONVERSION SETTINGS ===
            messengerUrl: 'https://m.me/echotelofficial',
            web3formsAccessKey: '',
            mapCoords: {
                lat: 18.186473,
                lng: 120.569267
            },

            gmapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1715.1070616341092!2d120.56926705499313!3d18.18647303759512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x338ec72bc8f00cbb%3A0x16dde984cd604bce!2sE%20%26%20C%20Hotel!5e1!3m2!1sen!2sph!4v1704590024929!5m2!1sen!2sph',
            policies: {
                checkIn: '2:00 PM',
                checkOut: '12:00 NN',
                earlyLateFeePerHour: 200,
                petFeeSmall: 500,
                petFeeBig: 1000,
                extraBedFee: 850,
                breakfastIncluded: true,
                rateNotes: [
                    'Rates are inclusive of breakfast.',
                    'Rates do not reflect peak season rates.'
                ]
            },
            social: {
                facebook: '',
                instagram: '',
                twitter: ''
            },
            about: {
                intro: 'Experience Ilocano Hospitality! Located along Airport Road, Brgy. 47 Bengcag, Laoag City (Near NWU), we provide comfortable airconditioned rooms, complimentary breakfast, airport transfer, and a spacious Function Hall.',
                storyTitle: 'Experience Ilocano Hospitality',
                storyText: 'Founded with a vision to offer warm and reliable hospitality in Laoag City, we welcome solo travelers, couples, families, and pet owners alike. Enjoy clean airconditioned rooms with hot & cold showers, airport transfer service, generous parking, and a dedicated Function Hall for your gatherings.',
                heroImage: './images/about/7.jpg',
                stats: [
                    { icon: './images/about/hotel.png',        bi_icon: 'bi-door-open-fill', label: '27 ROOMS' },
                    { icon: './images/about/rating.png',       bi_icon: 'bi-people-fill',    label: '500+ GUESTS' },
                    { icon: './images/about/satisfaction.png', bi_icon: 'bi-star-fill',      label: '200+ REVIEWS' },
                    { icon: './images/about/team.png',         bi_icon: 'bi-headset',        label: '24/7 STAFF' }
                ]
            }
        },

        defaultRoomImg: 'images/rooms/1.jpg',
        defaultFacIcon: 'images/features/star-fill.svg',
        pawSvg: PAW_SVG,

        // "Minutes Away From" Location Highlights
        nearbyLandmarks: [
            {
                name: 'Northwestern University',
                time: '~2 mins',
                mode: 'drive',
                bi_icon: 'bi-mortarboard-fill',
                detail: 'Just along Airport Road — convenient for visiting families, guests, and campus events.'
            },
            {
                name: 'Laoag International Airport',
                time: '~5 mins',
                mode: 'drive',
                bi_icon: 'bi-airplane-fill',
                detail: 'Stress-free arrival and departure along Airport Road with airport transfer available.'
            },
            {
                name: 'Laoag City Proper',
                time: '~10 mins',
                mode: 'drive',
                bi_icon: 'bi-building-fill',
                detail: 'Easy access to Aurora Park, Sinking Bell Tower, business hubs, and local Ilocano dining.'
            },
            {
                name: 'La Paz Sand Dunes',
                time: '~15 mins',
                mode: 'drive',
                bi_icon: 'bi-sun-fill',
                detail: 'Short ride to Laoag’s iconic 4x4 sand dunes adventure and scenic sunset views.'
            }
        ],

        // Frequently Asked Questions (FAQs)
        faqs: [
            {
                icon: 'bi-clock',
                q: 'What are the standard check-in and check-out times?',
                a: 'Standard check-in starts at 2:00 PM and check-out is at 12:00 NN. Early check-in or late check-out may be arranged depending on room availability for ₱200 per hour.'
            },
            {
                icon: 'bi-cup-hot-fill',
                q: 'Are room rates inclusive of breakfast and amenities?',
                a: 'Yes! All published room rates (Single ₱1,440, Double ₱2,440, Triple ₱3,300, and Family ₱5,000) are inclusive of breakfast, airconditioning, Wi-Fi, Cable TV, private toilet & bath with hot & cold shower, guest kit, and toiletries. Please note that published rates do not reflect peak season rates.'
            },
            {
                icon: 'bi-heart-fill',
                q: 'Are pets allowed, and how much is the pet fee?',
                a: 'Yes, we are a pet-friendly hotel! A pet fee of ₱500 applies for small pets and ₱1,000 for big pets. Please inform our front desk in advance about the size and number of pets joining your stay.'
            },
            {
                icon: 'bi-plus-square',
                q: 'Can we request an extra bed for an additional guest?',
                a: 'Yes, an Extra Bed with Breakfast is available for ₱850. Just indicate how many extra beds you need in your inquiry so our housekeeping team can prepare your room before arrival.'
            },
            {
                icon: 'bi-airplane-fill',
                q: 'Do you offer Airport Transfer and free on-site parking?',
                a: 'Yes. We are located along Airport Road, Brgy. 47 Bengcag (near NWU), just minutes from Laoag International Airport. Airport transfer can be coordinated with our front desk prior to your flight, and free on-site parking is available for guests.'
            },
            {
                icon: 'bi-building',
                q: 'How can we reserve the Function Hall for seminars or private events?',
                a: 'You can inquire directly using the contact form above (select or type "Function Hall Inquiry" as the subject) or call us at 0947-470-2028 / 0917-555-1238 with your target date, estimated guest count, and event type so we can provide availability and packages.'
            },
            {
                icon: 'bi-calendar-check',
                q: 'How do we confirm a room reservation?',
                a: 'Send your preferred check-in/check-out dates, room type, and number of guests via our inquiry form, email (enchotelofficial@gmail.com), or by calling 0947-470-2028 / 0917-555-1238. Our 24/7 front desk will confirm live availability and walk you through the reservation details.'
            }
        ],

        // Hero Carousel slides
        carousel: [
            { src: 'images/carousel/1.jpg', fallback: 'images/rooms/7.jpg', alt: 'Triple Room' },
            { src: 'images/carousel/2.jpg', fallback: 'images/rooms/6.jpg', alt: 'Double Room' },
            { src: 'images/carousel/3.jpg', fallback: 'images/rooms/4.jpg', alt: 'Family Room' },
            { src: 'images/carousel/4.jpg', fallback: 'images/rooms/5.jpg', alt: 'Cozy Dining Area' }
        ],

        // Featured Venue Showcase
        featuredVenues: [
            {
                id: 'function-hall',
                badge: 'EVENTS & CONFERENCES',
                title: 'Function Hall',
                subtitle: 'Spacious Event Venue with Wide Parking Space',
                image_paths: [
                    'images/facilities/function_hall.jpg',
                    'images/facilities/854.jpg',
                    'images/function_hall.jpg',
                    'images/854.jpg',
                    'images/rooms/854.jpg',
                    '854.jpg'
                ],
                gallery: [
                    {
                        paths: [
                            'images/facilities/function_hall.jpg',
                            'images/facilities/854.jpg',
                            'images/function_hall.jpg',
                            'images/854.jpg',
                            'images/rooms/854.jpg',
                            '854.jpg'
                        ],
                        caption: 'Function Hall — Exterior & Wide Parking'
                    },
                    {
                        paths: [
                            'images/facilities/function_hall_interior.jpg',
                            'images/facilities/function_hall_2.jpg'
                        ],
                        caption: 'Function Hall — Airconditioned Interior',
                        optional: true
                    },
                    {
                        paths: [
                            'images/facilities/function_hall_setup.jpg',
                            'images/facilities/function_hall_3.jpg'
                        ],
                        caption: 'Function Hall — Seminar & Event Setup',
                        optional: true
                    }
                ],
                description: 'Host seminars, trainings, corporate meetings, birthdays, weddings, and family gatherings in our dedicated Function Hall—complete with convenient ramp access and generous on-site parking right outside.',
                highlights: [
                    'Airconditioned Event Hall',
                    'Wide On-Site Parking in Front',
                    'Accessible Ramp & Entrance',
                    'Ideal for Seminars & Celebrations'
                ],
                inquirySubject: 'Function Hall Inquiry'
            }
        ],

        // 11 Active Inclusions / Amenities
        facilities: [
            { id: 1,  name: 'Breakfast',            bi_icon: 'bi-cup-hot-fill',     icon_url: 'images/features/dining.svg',    description: 'Complimentary breakfast included with every room stay to start your day right.' },
            { id: 2,  name: 'Airport Transfer',     bi_icon: 'bi-airplane-fill',    icon_url: 'images/features/star-fill.svg', description: 'Convenient airport transfer service just minutes away from Laoag International Airport.' },
            { id: 3,  name: 'Guest Kit',            bi_icon: 'bi-bag-check-fill',   icon_url: 'images/features/star-fill.svg', description: 'Fresh essential guest kits prepared in every room for a hassle-free arrival.' },
            { id: 4,  name: 'Wi-Fi',                bi_icon: 'bi-wifi',             icon_url: 'images/features/wifi.svg',      description: 'Reliable wireless internet access across guest rooms and common hotel areas.' },
            { id: 5,  name: 'Cable TV',             bi_icon: 'bi-tv-fill',          icon_url: 'images/features/tv.svg',        description: 'Flat-screen television with cable entertainment channels in every room.' },
            { id: 6,  name: 'Airconditioned Rooms', bi_icon: 'bi-snow',             icon_url: 'images/features/ac.svg',        description: 'Well-maintained airconditioned rooms for cool, restful comfort day and night.' },
            { id: 7,  name: 'Toilet and Bath',      bi_icon: 'bi-badge-wc-fill',    icon_url: 'images/features/star-fill.svg', description: 'Clean, private en-suite toilet and bath in all guest accommodations.' },
            { id: 8,  name: 'Hot & Cold Shower',    bi_icon: 'bi-thermometer-half', icon_url: 'images/features/star-fill.svg', description: 'Relaxing hot and cold shower system available anytime during your stay.' },
            { id: 9,  name: 'Parking Space',        bi_icon: 'bi-p-circle-fill',    icon_url: 'images/features/parking.svg',   description: 'Spacious and convenient on-site parking area for guests and event visitors.' },
            { id: 10, name: 'Function Hall',        bi_icon: 'bi-building',         icon_url: 'images/features/star-fill.svg', description: 'Spacious Function Hall available for conferences, seminars, parties, and celebrations.' },
            { id: 11, name: 'Toiletries',           bi_icon: 'bi-droplet-fill',     icon_url: 'images/features/star-fill.svg', description: 'Complimentary bath essentials and toiletries replenished for guest comfort.' }
        ],

        // 4 Official Room Types & Rates (with Featured Badges)
        rooms: [
            {
                id: 1,
                name: 'Single Room',
                occupancy_label: '1 Pax',
                beds_label: '1 Single Bed',
                price_per_night: 1440,
                image_url: 'images/rooms/1.jpg',
                gallery: [
                    { src: 'images/rooms/1.jpg', caption: 'Single Room — Cozy Solo Bed & Natural Light' },
                    { src: 'images/rooms/2.jpg', caption: 'In-Room Comfort & Storage Setup' },
                    { src: 'images/rooms/5.jpg', caption: 'Complimentary Breakfast & Dining Area' },
                    { src: 'images/rooms/single_bath.jpg', caption: 'Private Toilet & Hot/Cold Shower', optional: true }
                ],
                features_description: 'Cozy airconditioned room for solo travelers with 1 Single Bed, complimentary breakfast, private toilet and bath with hot & cold shower, Wi-Fi, Cable TV, guest kit, and toiletries.',
                facility_ids: [1, 3, 4, 5, 6, 7, 8, 11],
                guests_adults: 1,
                guests_children: 0,
                rating: 5,
                pet_friendly: 1,
                pet_fee_small: 500,
                pet_fee_big: 1000,
                total_units: 6
            },
            {
                id: 2,
                name: 'Double Room',
                badge: { text: 'Most Popular', icon: 'bi-fire', variant: 'gold' },
                occupancy_label: '2 Pax',
                beds_label: '1 Twin Bed',
                price_per_night: 2440,
                image_url: 'images/rooms/6.jpg',
                gallery: [
                    { src: 'images/rooms/6.jpg', caption: 'Double Room — Main View (2 Pax)' },
                    { src: 'images/rooms/2.jpg', caption: 'Work Desk, Cable TV & Wardrobe' },
                    { src: 'images/rooms/5.jpg', caption: 'Complimentary Breakfast & Dining Area' },
                    { src: 'images/rooms/double_bath.jpg', caption: 'Private Toilet & Hot/Cold Shower', optional: true }
                ],
                features_description: 'Comfortable airconditioned room good for 2 guests with 1 Twin Bed, complimentary breakfast, private toilet and bath with hot & cold shower, Wi-Fi, Cable TV, and full guest kit.',
                facility_ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11],
                guests_adults: 2,
                guests_children: 1,
                rating: 5,
                pet_friendly: 1,
                pet_fee_small: 500,
                pet_fee_big: 1000,
                total_units: 10
            },
            {
                id: 3,
                name: 'Triple Room',
                occupancy_label: '3 Pax',
                beds_label: '1 Queen, 1 Single',
                price_per_night: 3300,
                image_url: 'images/rooms/7.jpg',
                gallery: [
                    { src: 'images/rooms/7.jpg', caption: 'Triple Room — 1 Queen & 1 Single Bed' },
                    { src: 'images/rooms/3.jpg', caption: 'Spacious Interior & Easy-Clean Layout' },
                    { src: 'images/rooms/5.jpg', caption: 'Complimentary Breakfast & Dining Area' },
                    { src: 'images/rooms/triple_bath.jpg', caption: 'Private Toilet & Hot/Cold Shower', optional: true }
                ],
                features_description: 'Spacious airconditioned room for 3 guests equipped with 1 Queen Bed and 1 Single Bed, inclusive of breakfast, hot & cold shower, Wi-Fi, Cable TV, airport transfer, and on-site parking.',
                facility_ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11],
                guests_adults: 3,
                guests_children: 1,
                rating: 5,
                pet_friendly: 1,
                pet_fee_small: 500,
                pet_fee_big: 1000,
                total_units: 7
            },
            {
                id: 4,
                name: 'Family Room',
                badge: { text: 'Best for Families', icon: 'bi-people-fill', variant: 'obsidian' },
                occupancy_label: '5 Pax',
                beds_label: '1 Queen, 3 Single',
                price_per_night: 5000,
                image_url: 'images/rooms/4.jpg',
                gallery: [
                    { src: 'images/rooms/4.jpg', caption: 'Family Room — 1 Queen & 3 Single Beds' },
                    { src: 'images/rooms/3.jpg', caption: 'Generous Floor Space & Storage' },
                    { src: 'images/rooms/5.jpg', caption: 'Complimentary Breakfast & Dining Area' },
                    { src: 'images/rooms/family_bath.jpg', caption: 'Private Toilet & Hot/Cold Shower', optional: true }
                ],
                features_description: 'Generous airconditioned suite built for up to 5 guests with 1 Queen Bed and 3 Single Beds, complimentary breakfast, private toilet & bath with hot & cold shower, Wi-Fi, Cable TV, and parking.',
                facility_ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
                guests_adults: 5,
                guests_children: 2,
                rating: 5,
                pet_friendly: 1,
                pet_fee_small: 500,
                pet_fee_big: 1000,
                total_units: 4
            }
        ],

        testimonials: [
            {
                user_name: 'Maria Clara Santos',
                room_name: 'Triple Room',
                rating: 5,
                testimonial_text: 'Super clean rooms, very accommodating staff, and sobrang lapit sa Laoag Airport at NWU! Included na rin ang breakfast at welcome ang pet namin.',
                testimonial_date: 'November 18, 2026',
                profile_picture_path: ''
            },
            {
                user_name: 'Mark Anthony Reyes',
                room_name: 'Single Room',
                rating: 5,
                testimonial_text: 'Sulit ang ₱1,440 dahil inclusive of breakfast na, malamig ang aircon, may hot & cold shower, at mabilis ang Wi-Fi. Great Ilocano hospitality!',
                testimonial_date: 'October 29, 2026',
                profile_picture_path: ''
            },
            {
                user_name: 'Jenna & Miguel Bautista',
                room_name: 'Double Room',
                rating: 5,
                testimonial_text: 'Hirap maghanap ng pet-friendly hotel sa Ilocos Norte, pero dito sobrang welcome ng alaga namin! Malinis ang kwarto, masarap ang breakfast, at madali ang airport transfer.',
                testimonial_date: 'October 12, 2026',
                profile_picture_path: ''
            },
            {
                user_name: 'Paolo Mendoza',
                room_name: 'Family Room',
                rating: 5,
                testimonial_text: 'Sakto sa pamilya at barkada ang Family Room (1 Queen, 3 Single beds). Maluwag ang parking space at maganda rin ang Function Hall nila para sa events.',
                testimonial_date: 'September 25, 2026',
                profile_picture_path: ''
            }
        ],

        team: [
            { name: 'Hotel Management', title: 'Operations & Hospitality', picture_path: '', description: 'Dedicated to delivering authentic Ilocano hospitality and reliable guest service every day.' },
            { name: 'Front Desk & Transfer', title: '24/7 Guest Assistance', picture_path: '', description: 'Ready to assist with room reservations, airport transfers, and Function Hall inquiries.' },
            { name: 'Housekeeping Team', title: 'Cleanliness & Comfort', picture_path: '', description: 'Maintaining spotless airconditioned rooms, fresh guest kits, and pet-friendly spaces.' },
            { name: 'Dining & Kitchen', title: 'Complimentary Breakfast', picture_path: '', description: 'Serving freshly prepared breakfast and warm hospitality in our cozy dining area.' }
        ]
    };

    // Global Contrast, Editorial Frosted Glass Navbar, Mobile Drawer, Desktop FAB, Sticky Mobile CTA Bar, FAQ, Gallery & Scroll-Reveal Styles
    function injectGlobalStyles() {
        if (document.getElementById('ec-global-ui-styles')) return;
        const st = document.createElement('style');
        st.id = 'ec-global-ui-styles';
        st.textContent = `
            /* Card Contrast Polish (Dark Theme) */
            html[data-theme="dark"] .card .text-muted {
                color: #2b240c !important;
            }
            html[data-theme="dark"] .card .text-dark,
            html[data-theme="dark"] .card a.text-dark {
                color: #111111 !important;
            }
            html[data-theme="dark"] .card .card-body .text-warning {
                color: #141414 !important;
            }
            html[data-theme="dark"] .card .card-header .text-warning,
            html[data-theme="dark"] .card .pet-badge-pill .pet-paw-icon,
            html[data-theme="dark"] .card .policy-icon-badge,
            html[data-theme="dark"] .card .home-fac-icon-box,
            html[data-theme="dark"] .card .facility-icon-box,
            html[data-theme="dark"] .card .landmark-icon-box {
                color: #e8cc6b !important;
            }

            /* === 1. SLIM HOSPITALITY TOP BAR (DESKTOP) === */
            .ec-topbar {
                background-color: #070709;
                border-bottom: 1px solid rgba(212, 175, 55, 0.22);
                color: rgba(245, 240, 225, 0.8);
                font-size: 0.76rem;
                padding: 7px 0;
            }
            .ec-topbar-inner {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
            }
            .ec-topbar-group {
                display: flex;
                align-items: center;
                gap: 16px;
                flex-wrap: wrap;
            }
            .ec-topbar-item {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                white-space: nowrap;
            }
            .ec-topbar-item i {
                color: #d4af37;
                font-size: 0.82rem;
            }
            .ec-topbar a {
                color: #f5f0e1;
                text-decoration: none;
                font-weight: 500;
                transition: color 0.18s ease;
            }
            .ec-topbar a:hover { color: #f3da7b; }
            .ec-topbar-sep { opacity: 0.35; color: #d4af37; }
            .ec-topbar-pill {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                color: #e8cc6b;
                font-weight: 500;
            }
            html[data-theme="light"] .ec-topbar {
                background-color: #efe7d4;
                border-bottom-color: rgba(181, 141, 34, 0.28);
                color: #4a402a;
            }
            html[data-theme="light"] .ec-topbar a { color: #241e10; }
            html[data-theme="light"] .ec-topbar a:hover { color: #8c6a14; }
            html[data-theme="light"] .ec-topbar-item i,
            html[data-theme="light"] .ec-topbar-pill { color: #7c5e12; }

            /* === 2. FULL-WIDTH FROSTED GLASS EDITORIAL NAVBAR === */
            .ec-ed-header {
                position: sticky !important;
                top: 0 !important;
                z-index: 1030 !important;
                width: 100%;
                background: rgba(11, 11, 14, 0.84);
                backdrop-filter: blur(18px);
                -webkit-backdrop-filter: blur(18px);
                border-bottom: 1px solid rgba(212, 175, 55, 0.28);
                transition: background-color 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease, padding 0.25s ease;
                padding: 12px 0;
            }
            .ec-ed-header.is-scrolled {
                background: rgba(9, 9, 12, 0.94);
                border-bottom-color: rgba(212, 175, 55, 0.48);
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
                padding: 8px 0;
            }
            html[data-theme="light"] .ec-ed-header {
                background: rgba(252, 248, 240, 0.88);
                border-bottom-color: rgba(181, 141, 34, 0.28);
            }
            html[data-theme="light"] .ec-ed-header.is-scrolled {
                background: rgba(255, 252, 246, 0.96);
                border-bottom-color: rgba(181, 141, 34, 0.48);
                box-shadow: 0 10px 26px rgba(45, 34, 10, 0.1);
            }
            .ec-ed-bar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
            }
            .ec-ed-brand {
                display: inline-flex;
                align-items: center;
                gap: 11px;
                text-decoration: none;
                flex-shrink: 0;
            }
            .ec-ed-brand-logo {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                object-fit: cover;
                border: 2px solid rgba(212, 175, 55, 0.85);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
                transition: width 0.25s ease, height 0.25s ease, transform 0.2s ease;
            }
            .ec-ed-header.is-scrolled .ec-ed-brand-logo { width: 38px; height: 38px; }
            .ec-ed-brand:hover .ec-ed-brand-logo { transform: scale(1.04); }
            .ec-ed-brand-text { display: flex; flex-direction: column; line-height: 1.08; }
            .ec-ed-brand-name {
                font-family: 'Playfair Display', Georgia, serif;
                font-size: 1.08rem;
                font-weight: 700;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: #f8f2e2;
            }
            .ec-ed-brand-loc {
                font-family: 'Poppins', sans-serif;
                font-size: 0.62rem;
                font-weight: 600;
                letter-spacing: 0.24em;
                text-transform: uppercase;
                color: #d4af37;
                margin-top: 2px;
            }
            html[data-theme="light"] .ec-ed-brand-name { color: #19150c; }
            html[data-theme="light"] .ec-ed-brand-loc { color: #8c6a14; }

            .ec-ed-links {
                list-style: none;
                display: flex;
                align-items: center;
                gap: 26px;
                margin: 0;
                padding: 0;
            }
            .ec-ed-link {
                position: relative;
                display: inline-block;
                padding: 6px 2px;
                font-size: 0.88rem;
                font-weight: 500;
                letter-spacing: 0.02em;
                color: rgba(245, 240, 225, 0.86);
                text-decoration: none;
                white-space: nowrap;
                transition: color 0.2s ease;
            }
            .ec-ed-link::after {
                content: '';
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: 2px;
                border-radius: 999px;
                background: linear-gradient(90deg, #f3da7b 0%, #d4af37 100%);
                transform: scaleX(0);
                transform-origin: center;
                transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .ec-ed-link:hover,
            .ec-ed-link.active { color: #f3da7b; }
            .ec-ed-link.active { font-weight: 600; }
            .ec-ed-link:hover::after,
            .ec-ed-link.active::after { transform: scaleX(1); }
            html[data-theme="light"] .ec-ed-link { color: #2c2618; }
            html[data-theme="light"] .ec-ed-link:hover,
            html[data-theme="light"] .ec-ed-link.active { color: #7c5e12; }
            html[data-theme="light"] .ec-ed-link::after {
                background: linear-gradient(90deg, #b58c24 0%, #7c5e12 100%);
            }

            .ec-ed-actions {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                flex-shrink: 0;
            }
            .ec-ed-icon-btn {
                width: 38px;
                height: 38px;
                border-radius: 50%;
                border: 1px solid rgba(212, 175, 55, 0.45);
                background: rgba(212, 175, 55, 0.08);
                color: #e8cc6b;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 0.98rem;
                text-decoration: none;
                padding: 0;
                transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.18s ease, color 0.2s ease;
            }
            .ec-ed-icon-btn:hover {
                background: rgba(212, 175, 55, 0.2);
                border-color: #f3da7b;
                color: #fff2be;
                transform: translateY(-1px);
            }
            html[data-theme="light"] .ec-ed-icon-btn {
                color: #6b4e0b;
                background: rgba(212, 175, 55, 0.12);
                border-color: rgba(160, 122, 24, 0.42);
            }
            html[data-theme="light"] .ec-ed-icon-btn:hover {
                background: rgba(212, 175, 55, 0.24);
                color: #141414;
            }
            .ec-ed-cta {
                border-radius: 999px;
                padding: 8px 18px;
                font-size: 0.84rem;
                font-weight: 600;
                letter-spacing: 0.02em;
                white-space: nowrap;
                background: linear-gradient(135deg, #e8cc6b 0%, #c9a12e 100%);
                color: #0e0e10 !important;
                border: 1px solid rgba(243, 218, 123, 0.72);
                box-shadow: 0 6px 18px rgba(212, 175, 55, 0.24);
                text-decoration: none;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
            }
            .ec-ed-cta:hover {
                filter: brightness(1.06);
                transform: translateY(-1px);
                box-shadow: 0 10px 22px rgba(212, 175, 55, 0.34);
                color: #000000 !important;
            }

            /* === 3. MOBILE SLIDE-OUT OFFCANVAS DRAWER === */
            .ec-mobile-drawer {
                width: min(320px, 86vw) !important;
                background: #0d0d10 !important;
                color: #f5f0e1 !important;
                border-left: 1px solid rgba(212, 175, 55, 0.38) !important;
            }
            html[data-theme="light"] .ec-mobile-drawer {
                background: #faf6ec !important;
                color: #1c180e !important;
                border-left-color: rgba(181, 141, 34, 0.4) !important;
            }
            .ec-drawer-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 16px 20px;
                border-bottom: 1px solid rgba(212, 175, 55, 0.24);
            }
            .ec-drawer-close {
                width: 36px;
                height: 36px;
                border-radius: 50%;
                border: 1px solid rgba(212, 175, 55, 0.45);
                background: rgba(212, 175, 55, 0.1);
                color: #e8cc6b;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 0.95rem;
                cursor: pointer;
            }
            html[data-theme="light"] .ec-drawer-close {
                color: #6b4e0b;
                background: rgba(212, 175, 55, 0.15);
            }
            .ec-drawer-nav {
                list-style: none;
                margin: 0;
                padding: 8px 0;
                display: flex;
                flex-direction: column;
                gap: 4px;
            }
            .ec-drawer-link {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 12px 14px;
                border-radius: 12px;
                text-decoration: none;
                font-size: 0.96rem;
                font-weight: 500;
                color: #f5f0e1;
                border-left: 3px solid transparent;
                transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
            }
            .ec-drawer-link:hover { background: rgba(212, 175, 55, 0.12); color: #f3da7b; }
            .ec-drawer-link.active {
                background: rgba(212, 175, 55, 0.18);
                color: #f3da7b;
                font-weight: 600;
                border-left-color: #d4af37;
            }
            html[data-theme="light"] .ec-drawer-link { color: #241e10; }
            html[data-theme="light"] .ec-drawer-link:hover,
            html[data-theme="light"] .ec-drawer-link.active {
                background: rgba(212, 175, 55, 0.18);
                color: #6b4e0b;
            }
            .ec-drawer-footer {
                margin-top: auto;
                padding-top: 16px;
                border-top: 1px solid rgba(212, 175, 55, 0.24);
            }
            .ec-drawer-call {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 9px 12px;
                border-radius: 12px;
                text-decoration: none;
                font-size: 0.84rem;
                font-weight: 500;
                color: #f5f0e1;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(212, 175, 55, 0.26);
                margin-bottom: 8px;
            }
            .ec-drawer-call i { color: #e8cc6b; }
            html[data-theme="light"] .ec-drawer-call {
                color: #1c180e;
                background: #ffffff;
                border-color: rgba(181, 141, 34, 0.32);
            }
            html[data-theme="light"] .ec-drawer-call i { color: #7c5e12; }

            /* === MULTI-PHOTO GALLERY CONTROLS (ROOMS & FUNCTION HALL) === */
            .ec-gal-nav {
                position: absolute;
                top: 50%;
                transform: translateY(-50%);
                z-index: 4;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                border: 1px solid rgba(212, 175, 55, 0.65);
                background: rgba(14, 14, 16, 0.78);
                color: #e8cc6b;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 1.15rem;
                cursor: pointer;
                backdrop-filter: blur(6px);
                transition: background-color 0.2s ease, transform 0.2s ease, color 0.2s ease;
            }
            .ec-gal-nav:hover {
                background: #d4af37;
                color: #111111;
                transform: translateY(-50%) scale(1.06);
            }
            .ec-gal-nav.prev { left: 12px; }
            .ec-gal-nav.next { right: 12px; }
            .ec-gal-caption-bar {
                position: absolute;
                left: 12px;
                right: 12px;
                bottom: 12px;
                z-index: 3;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                pointer-events: none;
            }
            .ec-gal-pill {
                background: rgba(14, 14, 16, 0.8);
                color: #f5f0e1;
                border: 1px solid rgba(212, 175, 55, 0.45);
                font-size: 0.76rem;
                font-weight: 500;
                padding: 0.34rem 0.78rem;
                border-radius: 999px;
                backdrop-filter: blur(6px);
                max-width: 72%;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ec-gal-thumbs {
                display: flex;
                gap: 10px;
                overflow-x: auto;
                padding: 10px 2px 4px;
                scrollbar-width: thin;
            }
            .ec-gal-thumb {
                position: relative;
                width: 96px;
                height: 66px;
                padding: 0;
                border-radius: 10px;
                overflow: hidden;
                border: 2px solid transparent;
                background: #141414;
                opacity: 0.62;
                flex-shrink: 0;
                cursor: pointer;
                transition: opacity 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
            }
            .ec-gal-thumb:hover { opacity: 0.92; transform: translateY(-2px); }
            .ec-gal-thumb.active {
                opacity: 1;
                border-color: #d4af37;
                box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.28);
            }
            .ec-gal-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }

            /* === FLOATING QUICK-INQUIRE WIDGET (DESKTOP & TABLET) === */
            body.ec-is-loading #ec-quick-fab,
            body.ec-is-loading #ec-mobile-bar {
                opacity: 0 !important;
                pointer-events: none !important;
            }
            #ec-quick-fab {
                position: fixed;
                right: 22px;
                bottom: 22px;
                z-index: 1035;
                display: flex;
                flex-direction: column;
                align-items: flex-end;
                gap: 10px;
                transition: opacity 0.25s ease;
            }
            .ec-fab-menu {
                width: 248px;
                padding: 12px;
                border-radius: 18px;
                background: rgba(14, 14, 16, 0.96);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                border: 1px solid rgba(212, 175, 55, 0.55);
                box-shadow: 0 18px 42px rgba(0, 0, 0, 0.55);
                transform: translateY(14px) scale(0.95);
                opacity: 0;
                visibility: hidden;
                pointer-events: none;
                transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, visibility 0.2s ease;
            }
            #ec-quick-fab.is-open .ec-fab-menu {
                transform: translateY(0) scale(1);
                opacity: 1;
                visibility: visible;
                pointer-events: auto;
            }
            html[data-theme="light"] .ec-fab-menu {
                background: rgba(255, 253, 248, 0.98);
                border-color: rgba(181, 141, 34, 0.5);
                box-shadow: 0 16px 38px rgba(32, 24, 8, 0.2);
            }
            .ec-fab-menu-head {
                font-size: 0.72rem;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                color: #e8cc6b;
                padding: 2px 6px 8px;
                border-bottom: 1px solid rgba(212, 175, 55, 0.25);
                margin-bottom: 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            html[data-theme="light"] .ec-fab-menu-head {
                color: #7c5e12;
                border-bottom-color: rgba(181, 141, 34, 0.25);
            }
            .ec-fab-item {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 9px 10px;
                border-radius: 12px;
                text-decoration: none;
                color: #f5f0e1;
                font-size: 0.84rem;
                font-weight: 500;
                transition: background-color 0.18s ease, transform 0.18s ease;
            }
            .ec-fab-item:hover {
                background: rgba(212, 175, 55, 0.18);
                color: #fff4c8;
                transform: translateX(-2px);
            }
            html[data-theme="light"] .ec-fab-item { color: #1f1a10; }
            html[data-theme="light"] .ec-fab-item:hover {
                background: rgba(212, 175, 55, 0.2);
                color: #111111;
            }
            .ec-fab-item-icon {
                width: 34px;
                height: 34px;
                border-radius: 10px;
                background: rgba(212, 175, 55, 0.16);
                border: 1px solid rgba(212, 175, 55, 0.42);
                color: #e8cc6b;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 1rem;
                flex-shrink: 0;
            }
            html[data-theme="light"] .ec-fab-item-icon {
                background: rgba(212, 175, 55, 0.2);
                color: #7c5e12;
            }
            .ec-fab-item-icon.is-messenger {
                background: rgba(0, 132, 255, 0.18);
                border-color: rgba(0, 132, 255, 0.45);
                color: #4da6ff;
            }
            html[data-theme="light"] .ec-fab-item-icon.is-messenger { color: #0066cc; }
            .ec-fab-item small {
                display: block;
                font-size: 0.7rem;
                opacity: 0.76;
                font-weight: 400;
            }
            .ec-fab-trigger {
                height: 52px;
                padding: 0 20px 0 16px;
                border-radius: 999px;
                border: 1px solid rgba(255, 240, 180, 0.75);
                background: linear-gradient(135deg, #e8cc6b 0%, #c9a12e 100%);
                color: #111111;
                font-weight: 700;
                font-size: 0.88rem;
                display: inline-flex;
                align-items: center;
                gap: 8px;
                box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45), 0 0 0 0 rgba(212, 175, 55, 0.55);
                cursor: pointer;
                transition: transform 0.2s ease, filter 0.2s ease;
                animation: ecFabPulse 2.8s infinite;
            }
            .ec-fab-trigger:hover { transform: translateY(-2px); filter: brightness(1.06); }
            #ec-quick-fab.is-open .ec-fab-trigger {
                animation: none;
                background: #141414;
                color: #e8cc6b;
                border-color: rgba(212, 175, 55, 0.7);
            }
            @keyframes ecFabPulse {
                0%   { box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45), 0 0 0 0 rgba(212, 175, 55, 0.5); }
                70%  { box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45), 0 0 0 14px rgba(212, 175, 55, 0); }
                100% { box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45), 0 0 0 0 rgba(212, 175, 55, 0); }
            }

            /* === STICKY MOBILE QUICK-ACTION BAR (CALL | MESSAGE | BOOK NOW) === */
            #ec-mobile-bar {
                display: none;
                transition: opacity 0.25s ease;
            }
            @media (max-width: 767.98px) {
                body {
                    padding-bottom: calc(76px + env(safe-area-inset-bottom, 0px)) !important;
                }
                #ec-quick-fab {
                    display: none !important;
                }
                #ec-mobile-bar {
                    display: block;
                    position: fixed;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    z-index: 1035;
                    background: rgba(11, 11, 14, 0.94);
                    backdrop-filter: blur(18px);
                    -webkit-backdrop-filter: blur(18px);
                    border-top: 1px solid rgba(212, 175, 55, 0.45);
                    box-shadow: 0 -10px 28px rgba(0, 0, 0, 0.48);
                    padding: 8px 12px calc(8px + env(safe-area-inset-bottom, 0px));
                }
                html[data-theme="light"] #ec-mobile-bar {
                    background: rgba(255, 252, 245, 0.96);
                    border-top-color: rgba(181, 141, 34, 0.45);
                    box-shadow: 0 -8px 24px rgba(45, 34, 10, 0.14);
                }
                .ec-mbar-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr 1.25fr;
                    gap: 8px;
                    align-items: stretch;
                    max-width: 520px;
                    margin: 0 auto;
                }
                .ec-mbar-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 6px;
                    height: 46px;
                    padding: 0 10px;
                    border-radius: 12px;
                    font-size: 0.82rem;
                    font-weight: 600;
                    text-decoration: none;
                    color: #f5f0e1;
                    background: rgba(255, 255, 255, 0.06);
                    border: 1px solid rgba(212, 175, 55, 0.36);
                    cursor: pointer;
                    white-space: nowrap;
                    transition: background-color 0.18s ease, transform 0.15s ease, border-color 0.18s ease;
                }
                .ec-mbar-btn i {
                    font-size: 0.96rem;
                    color: #e8cc6b;
                }
                .ec-mbar-btn:active { transform: scale(0.97); }
                .ec-mbar-btn.is-active {
                    background: rgba(212, 175, 55, 0.2);
                    border-color: #f3da7b;
                    color: #f3da7b;
                }
                html[data-theme="light"] .ec-mbar-btn {
                    color: #1f1a10;
                    background: #ffffff;
                    border-color: rgba(181, 141, 34, 0.42);
                }
                html[data-theme="light"] .ec-mbar-btn i { color: #7c5e12; }
                html[data-theme="light"] .ec-mbar-btn.is-active {
                    background: rgba(212, 175, 55, 0.2);
                    border-color: #8c6a14;
                }
                .ec-mbar-btn.is-book {
                    background: linear-gradient(135deg, #f3da7b 0%, #d4af37 58%, #b58c24 100%) !important;
                    color: #0e0e10 !important;
                    border: 1px solid rgba(255, 244, 196, 0.78) !important;
                    box-shadow: 0 6px 18px rgba(212, 175, 55, 0.3);
                    font-weight: 700;
                }
                .ec-mbar-btn.is-book i {
                    color: #0e0e10 !important;
                }

                /* Slide-up Call Picker Sheet */
                .ec-mbar-sheet {
                    position: absolute;
                    left: 12px;
                    right: 12px;
                    bottom: calc(100% + 10px);
                    max-width: 420px;
                    margin: 0 auto;
                    padding: 12px;
                    border-radius: 16px;
                    background: rgba(14, 14, 18, 0.97);
                    backdrop-filter: blur(18px);
                    -webkit-backdrop-filter: blur(18px);
                    border: 1px solid rgba(212, 175, 55, 0.55);
                    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.6);
                    transform: translateY(14px);
                    opacity: 0;
                    visibility: hidden;
                    pointer-events: none;
                    transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, visibility 0.2s ease;
                }
                #ec-mobile-bar.is-call-open .ec-mbar-sheet {
                    transform: translateY(0);
                    opacity: 1;
                    visibility: visible;
                    pointer-events: auto;
                }
                html[data-theme="light"] .ec-mbar-sheet {
                    background: rgba(255, 253, 248, 0.98);
                    border-color: rgba(181, 141, 34, 0.55);
                    box-shadow: 0 14px 34px rgba(45, 34, 10, 0.22);
                }
                .ec-mbar-sheet-head {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    font-size: 0.72rem;
                    font-weight: 700;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    color: #e8cc6b;
                    padding: 2px 4px 8px;
                    margin-bottom: 8px;
                    border-bottom: 1px solid rgba(212, 175, 55, 0.25);
                }
                html[data-theme="light"] .ec-mbar-sheet-head { color: #7c5e12; }
                .ec-mbar-sheet-close {
                    border: 0;
                    background: transparent;
                    color: inherit;
                    font-size: 0.95rem;
                    padding: 2px 6px;
                    cursor: pointer;
                }
            }

            /* Directions Action Buttons */
            .ec-dir-btn {
                border-radius: 10px;
                font-weight: 600;
                font-size: 0.82rem;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
            }
            html[data-theme="dark"] .card .ec-dir-btn {
                background-color: #141414 !important;
                color: #f5e6b3 !important;
                border-color: #141414 !important;
            }
            html[data-theme="dark"] .card .ec-dir-btn:hover {
                background-color: #29220d !important;
                color: #ffffff !important;
            }

            /* === LUXURY FAQ ACCORDION (DARK & LIGHT THEME) === */
            .ec-faq-accordion .accordion-item {
                background-color: #ffffff;
                border: 1px solid rgba(212, 175, 55, 0.42);
                border-radius: 14px !important;
                overflow: hidden;
                margin-bottom: 12px;
                box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
            }
            .ec-faq-accordion .accordion-button {
                background-color: #ffffff;
                color: #1c1c1c;
                font-weight: 600;
                font-size: 0.94rem;
                padding: 16px 20px;
                gap: 12px;
                box-shadow: none !important;
            }
            .ec-faq-accordion .accordion-button:not(.collapsed) {
                background-color: #faf4e1;
                color: #6b4e0b;
                border-bottom: 1px solid rgba(212, 175, 55, 0.32);
            }
            .ec-faq-accordion .ec-faq-icon {
                width: 32px;
                height: 32px;
                border-radius: 9px;
                background: rgba(212, 175, 55, 0.16);
                border: 1px solid rgba(212, 175, 55, 0.45);
                color: #8c6d1f;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 0.95rem;
                flex-shrink: 0;
            }
            .ec-faq-accordion .accordion-body {
                background-color: #fffdf8;
                color: #3f3a2e;
                font-size: 0.9rem;
                line-height: 1.7;
                padding: 16px 20px 18px;
            }
            html[data-theme="dark"] .ec-faq-accordion .accordion-item {
                background-color: #141416;
                border-color: rgba(212, 175, 55, 0.38);
                box-shadow: 0 10px 26px rgba(0, 0, 0, 0.42);
            }
            html[data-theme="dark"] .ec-faq-accordion .accordion-button {
                background-color: #141416;
                color: #f5f0e1;
            }
            html[data-theme="dark"] .ec-faq-accordion .accordion-button:not(.collapsed) {
                background-color: #1f1b10;
                color: #e8cc6b;
                border-bottom-color: rgba(212, 175, 55, 0.3);
            }
            html[data-theme="dark"] .ec-faq-accordion .accordion-button::after {
                filter: invert(84%) sepia(36%) saturate(580%) hue-rotate(6deg) brightness(96%) contrast(92%);
            }
            html[data-theme="dark"] .ec-faq-accordion .ec-faq-icon {
                background: rgba(212, 175, 55, 0.14);
                border-color: rgba(212, 175, 55, 0.48);
                color: #e8cc6b;
            }
            html[data-theme="dark"] .ec-faq-accordion .accordion-body {
                background-color: #111113;
                color: rgba(245, 240, 225, 0.88);
            }

            /* === GLOBAL SCROLL-REVEAL ANIMATIONS === */
            .ec-sr-ready {
                opacity: 0;
                transform: translateY(24px);
                transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
                            transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
                will-change: opacity, transform;
            }
            .ec-sr-ready.ec-sr-visible { opacity: 1; transform: translateY(0); }
            @media (prefers-reduced-motion: reduce) {
                .ec-sr-ready {
                    opacity: 1 !important;
                    transform: none !important;
                    transition: none !important;
                }
            }

            @media (max-width: 1199.98px) {
                .ec-ed-links { gap: 18px; }
                .ec-ed-link { font-size: 0.84rem; }
            }
            @media (max-width: 575.98px) {
                .ec-ed-header { padding: 10px 0; }
                .ec-ed-brand-logo { width: 38px; height: 38px; }
                .ec-ed-brand-name { font-size: 0.96rem; }
                .ec-ed-brand-loc { font-size: 0.56rem; letter-spacing: 0.18em; }
                .ec-ed-cta { padding: 7px 13px; font-size: 0.78rem; }
                .ec-gal-thumb { width: 78px; height: 54px; }
            }
        `;
        document.head.appendChild(st);
    }

    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function truncateText(str, maxLen = 60) {
        const s = String(str ?? '').trim();
        if (s.length <= maxLen) return s;
        const cut = s.slice(0, maxLen);
        const lastSpace = cut.lastIndexOf(' ');
        const clean = (lastSpace > maxLen * 0.55) ? cut.slice(0, lastSpace) : cut;
        return clean.replace(/[,;:\-]+$/, '') + '…';
    }

    function getInitials(name) {
        const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
        if (!parts.length) return 'EC';
        let init = parts[0].charAt(0).toUpperCase();
        if (parts.length > 1) init += parts[parts.length - 1].charAt(0).toUpperCase();
        return init;
    }

    function formatMoney(amount) {
        return EC_SITE.hotel.currency + Number(amount || 0).toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function formatPhoneLinks(linkClass = 'text-decoration-none') {
        return EC_SITE.hotel.phones.map(p => {
            const clean = p.replace(/[^0-9+]/g, '');
            return `<a href="tel:${escapeHtml(clean)}" class="${linkClass}">${escapeHtml(p)}</a>`;
        }).join(' / ');
    }

    function getDirectionsUrls() {
        const c = EC_SITE.hotel.mapCoords || { lat: 18.186473, lng: 120.569267 };
        return {
            googleMaps: `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`,
            waze: `https://waze.com/ul?ll=${c.lat},${c.lng}&navigate=yes`
        };
    }

    function renderStars(rating) {
        const r = Math.max(1, Math.min(5, Number(rating) || 5));
        let html = '';
        for (let i = 1; i <= 5; i++) {
            html += i <= r ? '<i class="bi bi-star-fill"></i>' : '<i class="bi bi-star"></i>';
        }
        return html;
    }

    function getRoomFacilities(room) {
        const ids = Array.isArray(room.facility_ids) ? room.facility_ids : [];
        return EC_SITE.facilities.filter(f => ids.includes(f.id));
    }

    function renderFacIcon(fac, extraClass = '') {
        const iconClass = (fac && fac.bi_icon) ? fac.bi_icon : 'bi-star-fill';
        const cls = extraClass ? `bi ${iconClass} ${extraClass}` : `bi ${iconClass}`;
        return `<i class="${escapeHtml(cls)}" aria-hidden="true"></i>`;
    }

    function renderRoomBadge(room) {
        if (!room || !room.badge || !room.badge.text) return '';
        const variant = room.badge.variant === 'obsidian' ? 'is-obsidian' : 'is-gold';
        const icon = room.badge.icon || 'bi-star-fill';
        return `
            <span class="ec-room-badge ${variant}">
                <i class="bi ${escapeHtml(icon)}" aria-hidden="true"></i>
                <span>${escapeHtml(room.badge.text)}</span>
            </span>`;
    }

    function probeImage(url) {
        return new Promise(function (resolve) {
            const img = new Image();
            img.onload = function () { resolve(url); };
            img.onerror = function () { resolve(null); };
            img.src = url;
        });
    }

    async function resolveGallery(items) {
        const list = Array.isArray(items) ? items : [];
        const resolved = [];
        for (let i = 0; i < list.length; i++) {
            const item = list[i];
            const candidates = Array.isArray(item.paths)
                ? item.paths
                : (item.src ? [item.src] : []);
            let foundUrl = null;
            for (let j = 0; j < candidates.length; j++) {
                const ok = await probeImage(candidates[j]);
                if (ok) {
                    foundUrl = ok;
                    break;
                }
            }
            if (foundUrl) {
                resolved.push({
                    src: foundUrl,
                    caption: item.caption || ''
                });
            }
        }
        return resolved;
    }

    function renderFaqAccordion(containerId = 'ecFaqContainer') {
        const target = document.getElementById(containerId);
        if (!target) return;

        const list = Array.isArray(EC_SITE.faqs) ? EC_SITE.faqs : [];
        if (!list.length) return;

        const accId = `${containerId}_acc`;
        target.innerHTML = `
            <div class="accordion ec-faq-accordion" id="${escapeHtml(accId)}">
                ${list.map((item, idx) => {
                    const isFirst = idx === 0;
                    const collapseId = `${accId}_item_${idx}`;
                    const headingId = `${accId}_head_${idx}`;
                    return `
                    <div class="accordion-item">
                        <h3 class="accordion-header" id="${escapeHtml(headingId)}">
                            <button class="accordion-button ${isFirst ? '' : 'collapsed'}" type="button"
                                    data-bs-toggle="collapse" data-bs-target="#${escapeHtml(collapseId)}"
                                    aria-expanded="${isFirst ? 'true' : 'false'}"
                                    aria-controls="${escapeHtml(collapseId)}">
                                <span class="ec-faq-icon">
                                    <i class="bi ${escapeHtml(item.icon || 'bi-question-circle-fill')}" aria-hidden="true"></i>
                                </span>
                                <span>${escapeHtml(item.q)}</span>
                            </button>
                        </h3>
                        <div id="${escapeHtml(collapseId)}"
                             class="accordion-collapse collapse ${isFirst ? 'show' : ''}"
                             aria-labelledby="${escapeHtml(headingId)}"
                             data-bs-parent="#${escapeHtml(accId)}">
                            <div class="accordion-body">${escapeHtml(item.a)}</div>
                        </div>
                    </div>`;
                }).join('')}
            </div>`;
    }

    function getTheme() {
        const saved = localStorage.getItem('ec_ads_theme');
        return (saved === 'light' || saved === 'dark') ? saved : 'dark';
    }

    function applyTheme(theme) {
        const t = (theme === 'light') ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', t);
        localStorage.setItem('ec_ads_theme', t);
        const btn = document.getElementById('adsThemeToggleBtn');
        if (btn) {
            btn.innerHTML = t === 'dark'
                ? '<i class="bi bi-sun-fill" aria-hidden="true"></i>'
                : '<i class="bi bi-moon-stars-fill" aria-hidden="true"></i>';
            const title = t === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
            btn.setAttribute('aria-label', title);
            btn.setAttribute('title', title);
        }
    }

    function renderHeader(activePage) {
        const target = document.getElementById('site-header');
        if (!target) return;

        const h = EC_SITE.hotel;
        const isRooms = (activePage === 'rooms.html' || activePage === 'room_details.html');
        const currentTheme = getTheme();
        const themeIcon = currentTheme === 'dark'
            ? '<i class="bi bi-sun-fill" aria-hidden="true"></i>'
            : '<i class="bi bi-moon-stars-fill" aria-hidden="true"></i>';
        const themeTitle = currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';

        const phone1 = h.phones[0] || '0947-470-2028';
        const phone2 = h.phones[1] || '0917-555-1238';
        const clean1 = phone1.replace(/[^0-9+]/g, '');
        const clean2 = phone2.replace(/[^0-9+]/g, '');
        const messengerHref = (h.messengerUrl || '').trim();

        const navItems = [
            { href: 'index.html',        label: 'Home',         active: activePage === 'index.html' },
            { href: 'rooms.html',        label: 'Rooms',        active: isRooms },
            { href: 'facilities.html',   label: 'Facilities',   active: activePage === 'facilities.html' },
            { href: 'contact.html',      label: 'Contact Us',   active: activePage === 'contact.html' },
            { href: 'about.html',        label: 'About',        active: activePage === 'about.html' },
            { href: 'testimonials.html', label: 'Testimonials', active: activePage === 'testimonials.html' }
        ];

        const desktopLinksHtml = navItems.map(item => `
            <li>
                <a class="ec-ed-link ${item.active ? 'active' : ''}" href="${item.href}">${item.label}</a>
            </li>
        `).join('');

        const drawerLinksHtml = navItems.map(item => `
            <li>
                <a class="ec-drawer-link ${item.active ? 'active' : ''}" href="${item.href}">
                    <span>${item.label}</span>
                    <i class="bi bi-chevron-right small opacity-50" aria-hidden="true"></i>
                </a>
            </li>
        `).join('');

        document.documentElement.style.overflowX = 'clip';
        document.body.style.overflowX = 'clip';

        target.outerHTML = `
        <!-- 1. Slim Hospitality Top Utility Bar (Desktop) -->
        <div class="ec-topbar d-none d-lg-block">
            <div class="container px-3 px-md-4">
                <div class="ec-topbar-inner">
                    <div class="ec-topbar-group">
                        <span class="ec-topbar-item">
                            <i class="bi bi-geo-alt-fill" aria-hidden="true"></i>
                            Airport Road, Brgy. 47 Bengcag, Laoag City
                        </span>
                        <span class="ec-topbar-sep">|</span>
                        <span class="ec-topbar-item">
                            <i class="bi bi-telephone-fill" aria-hidden="true"></i>
                            ${formatPhoneLinks()}
                        </span>
                    </div>
                    <div class="ec-topbar-group">
                        <span class="ec-topbar-pill"><i class="bi bi-cup-hot-fill" aria-hidden="true"></i> Free Breakfast</span>
                        <span class="ec-topbar-sep">&bull;</span>
                        <span class="ec-topbar-pill"><i class="bi bi-heart-fill" aria-hidden="true"></i> Pet-Friendly</span>
                        <span class="ec-topbar-sep">&bull;</span>
                        <span class="ec-topbar-pill"><i class="bi bi-airplane-fill" aria-hidden="true"></i> Airport Transfer</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2. Full-Width Sticky Frosted Glass Editorial Navbar -->
        <header id="site-header" class="ec-ed-header">
            <div class="container px-3 px-md-4">
                <div class="ec-ed-bar">
                    <a class="ec-ed-brand" href="index.html" aria-label="E & C Hotel Home">
                        <img src="${h.logo}" alt="E & C Hotel Logo" class="ec-ed-brand-logo"
                             onerror="this.onerror=null;this.src='${h.logoFallback}';">
                        <span class="ec-ed-brand-text">
                            <span class="ec-ed-brand-name">E &amp; C Hotel</span>
                            <span class="ec-ed-brand-loc">Laoag City</span>
                        </span>
                    </a>

                    <nav class="d-none d-lg-block" aria-label="Main Navigation">
                        <ul class="ec-ed-links">${desktopLinksHtml}</ul>
                    </nav>

                    <div class="ec-ed-actions">
                        <a href="tel:${escapeHtml(clean1)}" class="ec-ed-icon-btn d-none d-sm-inline-flex"
                           aria-label="Call Front Desk" title="Call ${escapeHtml(phone1)}">
                            <i class="bi bi-telephone-fill" aria-hidden="true"></i>
                        </a>
                        <button type="button" id="adsThemeToggleBtn" class="ec-ed-icon-btn"
                                aria-label="${escapeHtml(themeTitle)}" title="${escapeHtml(themeTitle)}">
                            ${themeIcon}
                        </button>
                        <a href="contact.html" class="ec-ed-cta">
                            <i class="bi bi-calendar-check d-none d-sm-inline" aria-hidden="true"></i>
                            <span>Book / Inquire</span>
                        </a>
                        <button type="button" class="ec-ed-icon-btn d-lg-none"
                                data-bs-toggle="offcanvas" data-bs-target="#ecMobileDrawer"
                                aria-controls="ecMobileDrawer" aria-label="Open menu">
                            <i class="bi bi-list fs-5" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </div>
        </header>

        <!-- 3. Mobile Slide-Out Offcanvas Drawer -->
        <div class="offcanvas offcanvas-end ec-mobile-drawer" tabindex="-1" id="ecMobileDrawer" aria-labelledby="ecMobileDrawerLabel">
            <div class="ec-drawer-head">
                <a class="ec-ed-brand" href="index.html">
                    <img src="${h.logo}" alt="E & C Hotel Logo" class="ec-ed-brand-logo" style="width:38px;height:38px;"
                         onerror="this.onerror=null;this.src='${h.logoFallback}';">
                    <span class="ec-ed-brand-text" id="ecMobileDrawerLabel">
                        <span class="ec-ed-brand-name" style="font-size:0.98rem;">E &amp; C Hotel</span>
                        <span class="ec-ed-brand-loc">Laoag City</span>
                    </span>
                </a>
                <button type="button" class="ec-drawer-close" data-bs-dismiss="offcanvas" aria-label="Close menu">
                    <i class="bi bi-x-lg" aria-hidden="true"></i>
                </button>
            </div>
            <div class="offcanvas-body d-flex flex-column px-3 py-3">
                <nav aria-label="Mobile Navigation">
                    <ul class="ec-drawer-nav">${drawerLinksHtml}</ul>
                </nav>

                <div class="mt-3">
                    <a href="contact.html" class="ec-ed-cta w-100 justify-content-center py-2">
                        <i class="bi bi-calendar-check" aria-hidden="true"></i>
                        <span>Book / Inquire Now</span>
                    </a>
                </div>

                <div class="ec-drawer-footer">
                    <div class="small fw-semibold text-uppercase mb-2" style="letter-spacing:0.1em;color:#d4af37;font-size:0.7rem;">
                        24/7 Front Desk
                    </div>
                    <a href="tel:${escapeHtml(clean1)}" class="ec-drawer-call">
                        <i class="bi bi-telephone-fill" aria-hidden="true"></i>
                        <span>Smart: ${escapeHtml(phone1)}</span>
                    </a>
                    <a href="tel:${escapeHtml(clean2)}" class="ec-drawer-call">
                        <i class="bi bi-telephone-fill" aria-hidden="true"></i>
                        <span>Globe: ${escapeHtml(phone2)}</span>
                    </a>
                    ${messengerHref ? `
                        <a href="${escapeHtml(messengerHref)}" target="_blank" rel="noopener noreferrer" class="ec-drawer-call">
                            <i class="bi bi-messenger" aria-hidden="true"></i>
                            <span>Chat on Messenger</span>
                        </a>` : ''}
                    <p class="small opacity-75 mb-0 mt-2" style="font-size:0.74rem;line-height:1.45;">
                        <i class="bi bi-geo-alt-fill me-1" style="color:#d4af37;" aria-hidden="true"></i>${escapeHtml(h.address)}
                    </p>
                </div>
            </div>
        </div>`;

        const headerEl = document.getElementById('site-header');
        const toggleBtn = document.getElementById('adsThemeToggleBtn');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                applyTheme(next);
            });
        }

        if (headerEl) {
            const onScroll = function () {
                headerEl.classList.toggle('is-scrolled', window.scrollY > 36);
            };
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();
        }
    }

    function renderFooter() {
        const target = document.getElementById('site-footer');
        if (!target) return;

        const h = EC_SITE.hotel;
        let socialHtml = '';
        if (h.social.facebook) {
            socialHtml += `<a href="${escapeHtml(h.social.facebook)}" target="_blank" rel="noopener noreferrer" class="d-inline-block text-decoration-none mb-2 small"><i class="bi bi-facebook text-warning me-2"></i> Facebook</a><br>`;
        }
        if (h.social.instagram) {
            socialHtml += `<a href="${escapeHtml(h.social.instagram)}" target="_blank" rel="noopener noreferrer" class="d-inline-block text-decoration-none mb-2 small"><i class="bi bi-instagram text-warning me-2"></i> Instagram</a><br>`;
        }
        if (h.social.twitter) {
            socialHtml += `<a href="${escapeHtml(h.social.twitter)}" target="_blank" rel="noopener noreferrer" class="d-inline-block text-decoration-none mb-2 small"><i class="bi bi-twitter-x text-warning me-2"></i> Twitter / X</a><br>`;
        }
        if (!socialHtml) {
            socialHtml = '<p class="small text-secondary mb-0">Stay connected with our latest room promos and Function Hall bookings.</p>';
        }

        const year = new Date().getFullYear();

        target.innerHTML = `
        <footer class="container-fluid ec-footer mt-5 pt-4 pb-3">
            <div class="container">
                <div class="row g-4">
                    <div class="col-lg-5 col-md-12">
                        <div class="mb-3 d-flex align-items-center">
                            <img src="${h.logo}" width="54" height="54"
                                 class="rounded-circle object-fit-cover border border-warning shadow-sm"
                                 alt="Hotel Logo"
                                 onerror="this.onerror=null;this.src='${h.logoFallback}';">
                        </div>
                        <p class="small lh-lg mb-3">${escapeHtml(h.footerTagline)}</p>
                        <div class="small">
                            <div class="mb-1"><i class="bi bi-geo-alt-fill text-warning me-2"></i>${escapeHtml(h.address)}</div>
                            <div class="mb-1"><i class="bi bi-telephone-fill text-warning me-2"></i>${formatPhoneLinks('text-decoration-none')}</div>
                            <div><i class="bi bi-envelope-fill text-warning me-2"></i><a href="mailto:${escapeHtml(h.email)}" class="text-decoration-none">${escapeHtml(h.email)}</a></div>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <h5 class="mb-3 fw-semibold">Quick Links</h5>
                        <ul class="list-unstyled small">
                            <li class="mb-2"><a href="index.html" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> Home</a></li>
                            <li class="mb-2"><a href="rooms.html" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> Rooms &amp; Rates</a></li>
                            <li class="mb-2"><a href="facilities.html" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> Inclusions &amp; Amenities</a></li>
                            <li class="mb-2"><a href="contact.html" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> Contact Us &amp; FAQs</a></li>
                            <li class="mb-2"><a href="about.html" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> About Us</a></li>
                            <li><a href="testimonials.html" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> Guest Testimonials</a></li>
                        </ul>
                    </div>
                    <div class="col-lg-3 col-md-6">
                        <h5 class="mb-3 fw-semibold">Policies &amp; Hours</h5>
                        <div class="small mb-3">
                            <div class="mb-1"><i class="bi bi-clock text-warning me-2"></i>Check-in: ${escapeHtml(h.policies.checkIn)}</div>
                            <div class="mb-1"><i class="bi bi-clock-history text-warning me-2"></i>Check-out: ${escapeHtml(h.policies.checkOut)}</div>
                            <div><i class="bi bi-cup-hot-fill text-warning me-2"></i>Rates include Breakfast</div>
                        </div>
                        ${socialHtml}
                    </div>
                </div>
            </div>
        </footer>
        <h6 class="text-center ec-footer-bottom p-3 m-0 small">
            Copyright &copy; ${year}. All Rights Reserved.
        </h6>`;

        renderFloatingWidget();
        renderMobileActionBar();
    }

    function renderFloatingWidget() {
        if (document.getElementById('ec-quick-fab')) return;

        const h = EC_SITE.hotel;
        const dirs = getDirectionsUrls();
        const phone1 = h.phones[0] || '0947-470-2028';
        const phone2 = h.phones[1] || '0917-555-1238';
        const clean1 = phone1.replace(/[^0-9+]/g, '');
        const clean2 = phone2.replace(/[^0-9+]/g, '');
        const messengerHref = (h.messengerUrl || '').trim();

        const fab = document.createElement('div');
        fab.id = 'ec-quick-fab';
        fab.innerHTML = `
            <div class="ec-fab-menu" id="ecFabMenu" role="dialog" aria-label="Quick Contact Options">
                <div class="ec-fab-menu-head">
                    <span>Quick Inquiry</span>
                    <span class="badge rounded-pill text-bg-warning text-dark" style="font-size: 0.65rem;">24/7 Desk</span>
                </div>
                ${messengerHref ? `
                    <a href="${escapeHtml(messengerHref)}" target="_blank" rel="noopener noreferrer" class="ec-fab-item">
                        <span class="ec-fab-item-icon is-messenger"><i class="bi bi-messenger" aria-hidden="true"></i></span>
                        <span>Chat on Messenger<small>Fastest response</small></span>
                    </a>` : ''}
                <a href="tel:${escapeHtml(clean1)}" class="ec-fab-item">
                    <span class="ec-fab-item-icon"><i class="bi bi-telephone-fill" aria-hidden="true"></i></span>
                    <span>Call Front Desk (Smart)<small>${escapeHtml(phone1)}</small></span>
                </a>
                <a href="tel:${escapeHtml(clean2)}" class="ec-fab-item">
                    <span class="ec-fab-item-icon"><i class="bi bi-telephone-fill" aria-hidden="true"></i></span>
                    <span>Call Front Desk (Globe)<small>${escapeHtml(phone2)}</small></span>
                </a>
                <a href="${escapeHtml(dirs.googleMaps)}" target="_blank" rel="noopener noreferrer" class="ec-fab-item">
                    <span class="ec-fab-item-icon"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i></span>
                    <span>Get Directions<small>Google Maps Navigation</small></span>
                </a>
                <a href="contact.html" class="ec-fab-item">
                    <span class="ec-fab-item-icon"><i class="bi bi-envelope-paper-fill" aria-hidden="true"></i></span>
                    <span>Send Inquiry Form<small>Room &amp; Function Hall rates</small></span>
                </a>
            </div>
            <button type="button" id="ecFabTrigger" class="ec-fab-trigger" aria-expanded="false" aria-controls="ecFabMenu">
                <i class="bi bi-chat-dots-fill fs-5" id="ecFabIcon" aria-hidden="true"></i>
                <span id="ecFabLabel">Book / Call</span>
            </button>
        `;
        document.body.appendChild(fab);

        const trigger = document.getElementById('ecFabTrigger');
        const iconEl = document.getElementById('ecFabIcon');
        const labelEl = document.getElementById('ecFabLabel');

        function setOpen(open) {
            fab.classList.toggle('is-open', open);
            trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
            iconEl.className = open ? 'bi bi-x-lg fs-6' : 'bi bi-chat-dots-fill fs-5';
            labelEl.textContent = open ? 'Close' : 'Book / Call';
        }

        trigger.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(!fab.classList.contains('is-open'));
        });

        document.addEventListener('click', function (e) {
            if (fab.classList.contains('is-open') && !fab.contains(e.target)) {
                setOpen(false);
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && fab.classList.contains('is-open')) {
                setOpen(false);
            }
        });
    }

    function renderMobileActionBar() {
        if (document.getElementById('ec-mobile-bar')) return;

        const h = EC_SITE.hotel;
        const dirs = getDirectionsUrls();
        const phone1 = h.phones[0] || '0947-470-2028';
        const phone2 = h.phones[1] || '0917-555-1238';
        const clean1 = phone1.replace(/[^0-9+]/g, '');
        const clean2 = phone2.replace(/[^0-9+]/g, '');
        const messengerHref = (h.messengerUrl || '').trim();

        const msgHref = messengerHref ? messengerHref : `sms:${clean1}`;
        const msgAttrs = messengerHref ? 'target="_blank" rel="noopener noreferrer"' : '';
        const msgIcon = messengerHref ? 'bi-messenger' : 'bi-chat-dots-fill';

        const bar = document.createElement('nav');
        bar.id = 'ec-mobile-bar';
        bar.setAttribute('aria-label', 'Mobile Quick Actions');
        bar.innerHTML = `
            <div class="ec-mbar-sheet" id="ecMbarCallSheet" role="dialog" aria-label="Call Front Desk">
                <div class="ec-mbar-sheet-head">
                    <span>24/7 Front Desk Hotline</span>
                    <button type="button" class="ec-mbar-sheet-close" id="ecMbarSheetClose" aria-label="Close">
                        <i class="bi bi-x-lg" aria-hidden="true"></i>
                    </button>
                </div>
                <a href="tel:${escapeHtml(clean1)}" class="ec-fab-item">
                    <span class="ec-fab-item-icon"><i class="bi bi-telephone-fill" aria-hidden="true"></i></span>
                    <span>Call Smart Hotline<small>${escapeHtml(phone1)}</small></span>
                </a>
                <a href="tel:${escapeHtml(clean2)}" class="ec-fab-item">
                    <span class="ec-fab-item-icon"><i class="bi bi-telephone-fill" aria-hidden="true"></i></span>
                    <span>Call Globe Hotline<small>${escapeHtml(phone2)}</small></span>
                </a>
                <a href="${escapeHtml(dirs.googleMaps)}" target="_blank" rel="noopener noreferrer" class="ec-fab-item">
                    <span class="ec-fab-item-icon"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i></span>
                    <span>Google Maps Directions<small>Airport Rd, Brgy. 47 Bengcag</small></span>
                </a>
            </div>
            <div class="ec-mbar-grid">
                <button type="button" id="ecMbarCallBtn" class="ec-mbar-btn" aria-expanded="false" aria-controls="ecMbarCallSheet">
                    <i class="bi bi-telephone-fill" aria-hidden="true"></i>
                    <span>Call</span>
                </button>
                <a href="${escapeHtml(msgHref)}" ${msgAttrs} class="ec-mbar-btn">
                    <i class="bi ${msgIcon}" aria-hidden="true"></i>
                    <span>Message</span>
                </a>
                <a href="contact.html" class="ec-mbar-btn is-book">
                    <i class="bi bi-calendar-check-fill" aria-hidden="true"></i>
                    <span>Book Now</span>
                </a>
            </div>
        `;
        document.body.appendChild(bar);

        const callBtn = document.getElementById('ecMbarCallBtn');
        const closeBtn = document.getElementById('ecMbarSheetClose');

        function setSheetOpen(open) {
            bar.classList.toggle('is-call-open', open);
            callBtn.classList.toggle('is-active', open);
            callBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }

        callBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            setSheetOpen(!bar.classList.contains('is-call-open'));
        });

        closeBtn.addEventListener('click', function () {
            setSheetOpen(false);
        });

        document.addEventListener('click', function (e) {
            if (bar.classList.contains('is-call-open') && !bar.contains(e.target)) {
                setSheetOpen(false);
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && bar.classList.contains('is-call-open')) {
                setSheetOpen(false);
            }
        });
    }

    injectGlobalStyles();
    applyTheme(getTheme());

    window.EC_SITE = EC_SITE;
    window.EC_UI = {
        escapeHtml,
        truncateText,
        getInitials,
        formatMoney,
        formatPhoneLinks,
        getDirectionsUrls,
        renderStars,
        getRoomFacilities,
        renderFacIcon,
        renderRoomBadge,
        resolveGallery,
        renderFaqAccordion,
        renderHeader,
        renderFooter
    };
})();

// =========================================================
// IMMERSIVE LUXURY LOADING EXPERIENCE (SOLID CURTAIN, NO GHOSTING)
// =========================================================
(function () {
    'use strict';

    if (document.getElementById('ec-immersive-loader')) return;

    const S = window.EC_SITE || {};
    const logoSrc = (S.hotel && S.hotel.logo) ? S.hotel.logo : './images/ec_logo.png';
    const logoFallback = (S.hotel && S.hotel.logoFallback) ? S.hotel.logoFallback : './images/ec_logo_2.png';
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fromNav = sessionStorage.getItem('ec_nav_transition') === '1';
    sessionStorage.removeItem('ec_nav_transition');

    const STEP_DELAY_MS = reducedMotion ? 80 : 420;
    const HOLD_AT_100_MS = reducedMotion ? 80 : 320;

    const styleEl = document.createElement('style');
    styleEl.id = 'ec-immersive-loader-styles';
    styleEl.textContent = `
        body.ec-is-loading {
            overflow-y: hidden !important;
        }
        #ec-immersive-loader {
            position: fixed;
            inset: 0;
            z-index: 99999;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background-color: #09090b;
            background-image: radial-gradient(circle at center, #18150e 0%, #09090b 72%);
            border-bottom: 2px solid rgba(212, 175, 55, 0.75);
            box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
            transform: translateY(0);
            opacity: 1;
            transition: transform 0.75s cubic-bezier(0.77, 0, 0.175, 1);
            will-change: transform;
            pointer-events: all;
        }
        html[data-theme="light"] #ec-immersive-loader {
            background-color: #f5efe1;
            background-image: radial-gradient(circle at center, #fffdf7 0%, #f5efe1 75%);
            border-bottom: 2px solid rgba(181, 141, 34, 0.65);
            box-shadow: 0 20px 50px rgba(32, 24, 8, 0.16);
        }
        #ec-immersive-loader.ec-loader-exit {
            transform: translateY(-104%);
            pointer-events: none;
        }
        #ec-immersive-loader.ec-loader-hidden {
            display: none !important;
        }
        #ec-immersive-loader.ec-loader-drop {
            transition: transform 0.34s cubic-bezier(0.65, 0, 0.35, 1);
        }
        .ec-loader-stage {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 24px;
            transition: transform 0.45s ease, opacity 0.4s ease;
        }
        #ec-immersive-loader.ec-loader-exit .ec-loader-stage {
            transform: translateY(-18px) scale(0.97);
            opacity: 0;
        }
        .ec-loader-emblem {
            position: relative;
            width: 132px;
            height: 132px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 22px;
        }
        .ec-loader-glow {
            position: absolute;
            inset: -14px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(212, 175, 55, 0.34) 0%, rgba(212, 175, 55, 0) 70%);
            animation: ecPulseGlow 2.4s ease-in-out infinite;
        }
        .ec-loader-ring-outer {
            position: absolute;
            inset: 0;
            border-radius: 50%;
            border: 2px solid rgba(212, 175, 55, 0.16);
            border-top-color: #e8cc6b;
            border-right-color: rgba(212, 175, 55, 0.55);
            animation: ecSpinRing 1.35s cubic-bezier(0.55, 0.2, 0.45, 0.85) infinite;
        }
        .ec-loader-ring-inner {
            position: absolute;
            inset: 9px;
            border-radius: 50%;
            border: 1px dashed rgba(212, 175, 55, 0.4);
            animation: ecSpinRingReverse 7s linear infinite;
        }
        html[data-theme="light"] .ec-loader-ring-outer {
            border-color: rgba(160, 122, 24, 0.18);
            border-top-color: #aa8222;
            border-right-color: #d4af37;
        }
        .ec-loader-logo {
            position: relative;
            z-index: 2;
            width: 88px;
            height: 88px;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid rgba(212, 175, 55, 0.85);
            box-shadow: 0 8px 26px rgba(0, 0, 0, 0.5);
            animation: ecLogoBreath 2.4s ease-in-out infinite;
        }
        .ec-loader-tagline {
            font-family: 'Playfair Display', Georgia, serif;
            font-size: 0.92rem;
            letter-spacing: 0.24em;
            text-transform: uppercase;
            color: #e8cc6b;
            margin: 0 0 18px 0;
            opacity: 1;
        }
        html[data-theme="light"] .ec-loader-tagline { color: #7c5e12; }
        .ec-loader-progress-wrap {
            width: min(240px, 70vw);
            height: 4px;
            border-radius: 999px;
            background: rgba(212, 175, 55, 0.2);
            overflow: hidden;
            position: relative;
        }
        .ec-loader-progress-bar {
            height: 100%;
            width: 0%;
            border-radius: 999px;
            background: linear-gradient(90deg, #aa8222 0%, #f3da7b 55%, #d4af37 100%);
            box-shadow: 0 0 12px rgba(232, 204, 107, 0.65);
            transition: width 0.36s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ec-loader-percent {
            margin-top: 10px;
            font-family: 'Poppins', sans-serif;
            font-size: 0.78rem;
            font-weight: 600;
            letter-spacing: 0.2em;
            color: rgba(245, 240, 225, 0.82);
        }
        html[data-theme="light"] .ec-loader-percent { color: rgba(45, 36, 12, 0.78); }
        @keyframes ecSpinRing { to { transform: rotate(360deg); } }
        @keyframes ecSpinRingReverse { to { transform: rotate(-360deg); } }
        @keyframes ecPulseGlow {
            0%, 100% { transform: scale(0.94); opacity: 0.65; }
            50%      { transform: scale(1.08); opacity: 1; }
        }
        @keyframes ecLogoBreath {
            0%, 100% { transform: scale(1); }
            50%      { transform: scale(1.035); }
        }
        @media (prefers-reduced-motion: reduce) {
            #ec-immersive-loader,
            .ec-loader-stage,
            .ec-loader-ring-outer,
            .ec-loader-ring-inner,
            .ec-loader-glow,
            .ec-loader-logo {
                animation: none !important;
                transition-duration: 0.15s !important;
            }
        }
    `;
    document.head.appendChild(styleEl);

    const loader = document.createElement('div');
    loader.id = 'ec-immersive-loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-label', 'Loading experience');
    loader.innerHTML = `
        <div class="ec-loader-stage">
            <div class="ec-loader-emblem">
                <div class="ec-loader-glow"></div>
                <div class="ec-loader-ring-outer"></div>
                <div class="ec-loader-ring-inner"></div>
                <img src="${logoSrc}" alt="Hotel Logo" class="ec-loader-logo"
                     onerror="this.onerror=null;this.src='${logoFallback}';">
            </div>
            <p class="ec-loader-tagline">Experience Ilocano Hospitality</p>
            <div class="ec-loader-progress-wrap">
                <div class="ec-loader-progress-bar" id="ecLoaderBar"></div>
            </div>
            <div class="ec-loader-percent" id="ecLoaderPercent">${fromNav ? '25%' : '0%'}</div>
        </div>
    `;

    document.body.classList.add('ec-is-loading');
    document.body.prepend(loader);
    document.documentElement.classList.remove('ec-preload');

    const barEl = document.getElementById('ecLoaderBar');
    const pctEl = document.getElementById('ecLoaderPercent');

    let isDismissed = false;
    let pageReady = (document.readyState === 'complete');
    let waitingForLoadAt75 = false;

    function setStep(val, instant) {
        if (barEl) {
            if (instant) {
                barEl.style.transition = 'none';
                barEl.style.width = val + '%';
                void barEl.offsetWidth;
                barEl.style.transition = '';
            } else {
                barEl.style.width = val + '%';
            }
        }
        if (pctEl) pctEl.textContent = val + '%';
    }

    function finishAt100() {
        if (isDismissed) return;
        isDismissed = true;
        setStep(100);

        setTimeout(function () {
            loader.classList.remove('ec-loader-drop');
            loader.classList.add('ec-loader-exit');
            document.body.classList.remove('ec-is-loading');
            window.dispatchEvent(new CustomEvent('ec:loaderExit'));

            setTimeout(function () {
                loader.classList.add('ec-loader-hidden');
            }, reducedMotion ? 160 : 780);
        }, HOLD_AT_100_MS);
    }

    function runFrom50() {
        setTimeout(function () {
            if (isDismissed) return;
            setStep(50);

            setTimeout(function () {
                if (isDismissed) return;
                setStep(75);

                setTimeout(function () {
                    if (isDismissed) return;
                    if (pageReady) {
                        finishAt100();
                    } else {
                        waitingForLoadAt75 = true;
                    }
                }, STEP_DELAY_MS);
            }, STEP_DELAY_MS);
        }, STEP_DELAY_MS);
    }

    if (fromNav) {
        setStep(25, true);
        runFrom50();
    } else {
        setTimeout(function () {
            if (isDismissed) return;
            setStep(25);
            runFrom50();
        }, 140);
    }

    window.addEventListener('load', function () {
        pageReady = true;
        if (waitingForLoadAt75) {
            finishAt100();
        }
    }, { once: true });

    setTimeout(finishAt100, 3500);

    document.addEventListener('click', function (e) {
        if (reducedMotion || e.defaultPrevented) return;
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        const link = e.target.closest('a[href]');
        if (!link) return;
        if (link.hasAttribute('download') || link.getAttribute('data-bs-toggle')) return;

        const targetAttr = (link.getAttribute('target') || '').toLowerCase();
        if (targetAttr && targetAttr !== '_self') return;

        const rawHref = (link.getAttribute('href') || '').trim();
        if (!rawHref || rawHref.startsWith('#') || /^(mailto:|tel:|sms:|javascript:)/i.test(rawHref)) return;

        let dest;
        try {
            dest = new URL(link.href, window.location.href);
        } catch (err) {
            return;
        }
        if (dest.origin !== window.location.origin) return;
        if (dest.pathname === window.location.pathname && dest.search === window.location.search && dest.hash) return;

        e.preventDefault();
        sessionStorage.setItem('ec_nav_transition', '1');

        setStep(25, true);
        loader.classList.remove('ec-loader-hidden');
        loader.classList.add('ec-loader-exit', 'ec-loader-drop');
        document.body.classList.add('ec-is-loading');

        void loader.offsetWidth;
        loader.classList.remove('ec-loader-exit');

        setTimeout(function () {
            window.location.href = dest.href;
        }, 360);
    });

    window.addEventListener('pageshow', function (event) {
        if (event.persisted) {
            sessionStorage.removeItem('ec_nav_transition');
            loader.classList.remove('ec-loader-drop', 'ec-loader-exit');
            loader.classList.add('ec-loader-hidden');
            document.body.classList.remove('ec-is-loading');
            document.documentElement.classList.remove('ec-preload');
            window.dispatchEvent(new CustomEvent('ec:loaderExit'));
        }
    });
})();

// =========================================================
// SMOOTH SCROLL-REVEAL ANIMATIONS (ALL PAGES, AUTO-STAGGER)
// =========================================================
(function () {
    'use strict';

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') return;

    const TARGET_SELECTOR = [
        '.home-room-card',
        '.room-list-card',
        '.home-fac-card',
        '.facility-card',
        '.venue-showcase-card',
        '.policies-strip-card',
        '.policy-inline-card',
        '.landmark-card',
        '.about-stat-card',
        '.about-team-card',
        '.testimonial-card',
        '.details-section',
        '.ec-reveal'
    ].join(', ');

    let observer = null;
    let isActive = false;

    function revealElement(el) {
        el.classList.add('ec-sr-visible');
        if (observer) observer.unobserve(el);
    }

    function collectTargets() {
        const nodes = document.querySelectorAll(TARGET_SELECTOR);
        const staggerMap = new Map();

        nodes.forEach(function (el) {
            if (el.closest('#ec-immersive-loader, #site-header, #ec-quick-fab, #ec-mobile-bar, .modal, .offcanvas')) return;

            if (el.dataset.ecSrPrepared !== '1') {
                el.dataset.ecSrPrepared = '1';
                el.classList.add('ec-sr-ready');

                const row = el.closest('.row') || el.parentElement;
                const idx = staggerMap.get(row) || 0;
                staggerMap.set(row, idx + 1);
                const delayMs = Math.min(idx % 6, 5) * 70;
                if (delayMs > 0) {
                    el.style.transitionDelay = delayMs + 'ms';
                }
            }

            if (observer && el.dataset.ecSrObserved !== '1' && !el.classList.contains('ec-sr-visible')) {
                el.dataset.ecSrObserved = '1';
                observer.observe(el);
            }
        });
    }

    function activateScrollReveal() {
        if (!isActive) {
            isActive = true;
            observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        revealElement(entry.target);
                    }
                });
            }, {
                threshold: 0.01,
                rootMargin: '0px 0px -10px 0px'
            });

            let mutTimer = null;
            const mo = new MutationObserver(function () {
                clearTimeout(mutTimer);
                mutTimer = setTimeout(collectTargets, 40);
            });
            mo.observe(document.body, { childList: true, subtree: true });
        }

        collectTargets();
    }

    document.addEventListener('DOMContentLoaded', function () {
        setTimeout(collectTargets, 30);
    });

    window.addEventListener('ec:loaderExit', function () {
        setTimeout(activateScrollReveal, 120);
    }, { once: true });

    setTimeout(activateScrollReveal, 3600);
})();