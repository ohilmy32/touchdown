import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Search, ShoppingBag, Menu, X, Award, Book, Camera, Heart, ShoppingCart, Minus, Plus, ArrowLeft } from 'lucide-react';

const PeterSandersWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [showCaption, setShowCaption] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartQuantity, setCartQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('medium');

  const slides = [
    {
      title: "The Kaaba, Mecca",
      location: "Saudi Arabia, 1971",
      description: "One of the first Western photographers granted access to document the Hajj",
      color: "from-gray-800 via-gray-700 to-gray-900"
    },
    {
      title: "Sufi Gathering",
      location: "Morocco, 1985",
      description: "Capturing moments of spiritual devotion in the Maghreb",
      color: "from-amber-900 via-amber-800 to-orange-900"
    },
    {
      title: "Morning Prayer",
      location: "Xinjiang, China, 2019",
      description: "From the 'Heaven, Earth and the Ten Thousand Things' series",
      color: "from-blue-900 via-indigo-800 to-purple-900"
    },
    {
      title: "Jimi Hendrix",
      location: "London, 1967",
      description: "Rock and roll photography from the legendary 1960s era",
      color: "from-purple-900 via-pink-800 to-red-900"
    },
    {
      title: "The Alhambra",
      location: "Granada, Spain, 1992",
      description: "Islamic architecture in Andalusia",
      color: "from-teal-900 via-cyan-800 to-blue-900"
    }
  ];

  const collections = [
    {
      id: 'sixties',
      name: "60's and Musicians",
      description: "Iconic photographs from London's 1960s music scene, featuring legendary artists at the peak of their careers.",
      color: "from-purple-800 to-pink-900"
    },
    {
      id: 'subcontinent',
      name: "Asian Subcontinent",
      description: "India, Pakistan and Bangladesh - documenting diverse Muslim communities and rich cultural traditions.",
      color: "from-rose-700 to-pink-800"
    },
    {
      id: 'maghreb',
      name: "The Maghreb",
      description: "North African life and landscapes from Morocco to Tunisia, capturing markets, medinas and daily life.",
      color: "from-orange-700 to-red-800"
    },
    {
      id: 'eastafrica',
      name: "East Africa",
      description: "Documenting Islamic culture and traditions across East African communities.",
      color: "from-amber-800 to-yellow-900"
    },
    {
      id: 'fareast',
      name: "Far East",
      description: "Muslim communities of Southeast Asia and the Pacific, capturing diverse cultural expressions of faith.",
      color: "from-teal-700 to-cyan-800"
    },
    {
      id: 'silk',
      name: "The Silk Route",
      description: "Following ancient trade routes through Central Asia and China, documenting Muslim communities along the way.",
      color: "from-cyan-800 to-blue-900"
    },
    {
      id: 'europe',
      name: "Muslim Europe",
      description: "Islamic heritage and contemporary Muslim life across European nations.",
      color: "from-slate-700 to-gray-800"
    },
    {
      id: 'sacred',
      name: "Sacred Earth",
      description: "Journey through the holiest sites of Islam, from the Grand Mosque in Mecca to ancient pilgrimage routes across the Muslim world.",
      color: "from-emerald-800 to-green-900"
    },
    {
      id: 'middle',
      name: "The Middle East",
      description: "From the Arabian Peninsula to the Levant, capturing the heart of the Islamic world.",
      color: "from-yellow-700 to-amber-800"
    },
    {
      id: 'architecture',
      name: "Architecture",
      description: "Stunning Islamic architecture from mosques and madrasas to palaces and mausoleums.",
      color: "from-blue-800 to-indigo-900"
    },
    {
      id: 'portraits',
      name: "Portraits",
      description: "Intimate portraits capturing the dignity, wisdom and humanity of people across the Islamic world.",
      color: "from-amber-700 to-orange-800"
    },
    {
      id: 'imilchil',
      name: "Imilchil Wedding Festival",
      description: "Documenting the famous Berber wedding festival in the Atlas Mountains of Morocco.",
      color: "from-fuchsia-700 to-purple-800"
    }
  ];

  const generateGalleryImages = (collectionId) => {
    if (collectionId === 'maghreb') {
      return Array.from({ length: 32 }, (_, i) => ({
        id: i,
        title: `Morocco ${(i + 1).toString().padStart(2, '0')}`,
        location: "Morocco",
        year: "1985",
        color: 'from-orange-600 to-red-700',
        image: `/images/morocco/morocco_${(i + 1).toString().padStart(2, '0')}.jpg`
      }));
    }

    const colors = {
      sacred: ['from-emerald-600 to-teal-700', 'from-green-700 to-emerald-800', 'from-teal-600 to-cyan-700'],
      portraits: ['from-amber-600 to-orange-700', 'from-orange-600 to-red-600', 'from-yellow-600 to-amber-700'],
      architecture: ['from-blue-600 to-indigo-700', 'from-indigo-600 to-purple-700', 'from-cyan-600 to-blue-700'],
      maghreb: ['from-orange-600 to-red-700', 'from-red-600 to-pink-700', 'from-amber-600 to-orange-700'],
      subcontinent: ['from-purple-600 to-pink-700', 'from-pink-600 to-rose-700', 'from-fuchsia-600 to-purple-700'],
      rock: ['from-red-600 to-pink-700', 'from-pink-600 to-fuchsia-700', 'from-rose-600 to-red-700'],
      silk: ['from-cyan-600 to-blue-700', 'from-blue-600 to-indigo-700', 'from-sky-600 to-cyan-700'],
      middle: ['from-yellow-600 to-amber-700', 'from-amber-600 to-orange-700', 'from-orange-600 to-yellow-600']
    };

    const collectionColors = colors[collectionId] || colors.sacred;

    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      title: `Image ${i + 1}`,
      location: "Location Name",
      year: "2010",
      color: collectionColors[i % collectionColors.length]
    }));
  };

  const products = [
    {
      id: 1,
      title: "Heaven, Earth and the Ten Thousand Things",
      subtitle: "Coffee-table book, signed",
      price: 100,
      originalPrice: 125,
      onSale: true,
      description: "A monumental work documenting the rich spiritual and cultural heritage of Chinese Muslim communities across the Silk Route.",
      specs: ["Hardcover, 320 pages", "12 x 10 inches", "Over 200 color photographs", "Published 2024"],
      type: "Book",
      color: "from-amber-900 to-orange-950",
      image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=800&q=80",
      hoverImage: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80"
    },
    {
      id: 2,
      title: "Meetings with Mountains",
      subtitle: "Coffee-table book, signed",
      price: 195,
      description: "A fifty-year project featuring intimate portraits of spiritual luminaries with a foreword by His Holiness the Dalai Lama.",
      specs: ["Hardcover, 280 pages", "11 x 9 inches", "150+ color photographs", "Published 2023"],
      type: "Book",
      color: "from-teal-900 to-cyan-950",
      image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800&q=80",
      hoverImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
    },
    {
      id: 3,
      title: "The Kaaba at Dawn",
      subtitle: "The Hajj",
      price: 450,
      description: "Signed and numbered limited edition print from the legendary 1971 Hajj documentation.",
      specs: ["Available in multiple sizes", "Fuji Crystal Archive paper", "Hand-printed in London", "Signed and numbered"],
      type: "Limited Print",
      color: "from-gray-700 to-gray-900",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=800&q=80",
      hoverImage: "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?w=800&q=80",
      sizes: [
        { name: 'small', label: '24 x 36 inches', price: 450 },
        { name: 'medium', label: '30 x 40 inches', price: 750 },
        { name: 'large', label: '40 x 60 inches', price: 1200 }
      ]
    },
    {
      id: 4,
      title: "Jimi Hendrix Portrait, 1967",
      subtitle: "Rock and Roll Years",
      price: 850,
      description: "Iconic portrait from the legendary London rock and roll era.",
      specs: ["Available in multiple sizes", "Fuji Crystal Archive paper", "Hand-printed in London", "Signed and numbered"],
      type: "Limited Print",
      color: "from-purple-800 to-pink-900",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
      hoverImage: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80",
      sizes: [
        { name: 'small', label: '20 x 30 inches', price: 850 },
        { name: 'medium', label: '30 x 40 inches', price: 1400 }
      ]
    },
    {
      id: 5,
      title: "In the Name of God",
      subtitle: "Coffee-table book, unsigned",
      price: 90,
      originalPrice: 125,
      onSale: true,
      description: "Journey through the holiest sites of Islam, documenting the beauty and devotion of the Muslim world.",
      specs: ["Hardcover, 256 pages", "11 x 9 inches", "180+ color photographs", "Published 2022"],
      type: "Book",
      color: "from-emerald-900 to-teal-950",
      image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=80",
      hoverImage: "https://images.unsplash.com/photo-1609743522471-83c84ce23e32?w=800&q=80"
    },
    {
      id: 6,
      title: "Premium Card Box - Islamic World",
      subtitle: "24 Art Postcards",
      price: 25,
      description: "Beautiful collection of 24 art postcards featuring iconic images from the Islamic world.",
      specs: ["24 postcards", "High quality print", "Presented in premium box", "Perfect for collectors"],
      type: "Postcards",
      color: "from-blue-800 to-indigo-900",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
      hoverImage: "https://images.unsplash.com/photo-1587370560942-ad2a04eabb6d?w=800&q=80"
    },
    {
      id: 7,
      title: "Sufi Gathering, Morocco",
      subtitle: "The Maghreb",
      price: 995,
      description: "Limited edition print capturing the spiritual essence of Moroccan Sufism.",
      specs: ["Available in multiple sizes", "Fuji Crystal Archive paper", "Hand-printed in London", "Signed and numbered"],
      type: "Limited Print",
      color: "from-orange-700 to-red-800",
      image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&q=80",
      hoverImage: "https://images.unsplash.com/photo-1570544820546-8e958146e0c6?w=800&q=80",
      sizes: [
        { name: 'small', label: '24 x 36 inches', price: 995 },
        { name: 'medium', label: '30 x 40 inches', price: 1495 }
      ]
    },
    {
      id: 8,
      title: "The Art of Seeing",
      subtitle: "Workshop catalogue",
      price: 46,
      description: "Comprehensive guide to Peter Sanders' photography workshops and teaching philosophy.",
      specs: ["Softcover, 120 pages", "8.5 x 11 inches", "100+ photographs", "Published 2024"],
      type: "Book",
      color: "from-slate-700 to-gray-900",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
      hoverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80"
    },
    {
      id: 9,
      title: "Poster - Sacred Earth Collection",
      subtitle: "Poster, frame not included",
      price: 15,
      description: "Museum-quality poster featuring imagery from the Sacred Earth collection.",
      specs: ["24 x 36 inches", "Premium paper stock", "Frame not included", "Ready to hang"],
      type: "Poster",
      color: "from-green-700 to-emerald-800",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      hoverImage: "https://images.unsplash.com/photo-1604869515882-4d10fa4b0492?w=800&q=80"
    }
  ];

  const timeline = [
    {
      decade: "1960s",
      title: "Rock and Roll London",
      description: "Began career as one of London's leading music photographers, capturing iconic images of Jimi Hendrix, Bob Dylan, The Rolling Stones.",
      achievements: ["Photographed major rock concerts", "Images became classics", "Worked with top publications"]
    },
    {
      decade: "1970s",
      title: "Spiritual Journey Begins",
      description: "Traveled through India and Morocco. In 1971, obtained rare permission to photograph the Hajj.",
      achievements: ["First major documentation of Hajj", "Converted to Islam", "Began Islamic photography"]
    },
    {
      decade: "1980s-1990s",
      title: "Documenting the Islamic World",
      description: "Dedicated decades to photographing Muslim communities across continents.",
      achievements: ["Published first major books", "Exhibitions worldwide", "Established reputation"]
    },
    {
      decade: "2000s-Present",
      title: "Legacy and Education",
      description: "Continued documentation while focusing on major book projects and teaching workshops.",
      achievements: ["Meetings with Mountains project", "Art of Seeing workshops", "MOSAIC Ambassador"]
    }
  ];

  useEffect(() => {
    if (currentPage === 'home') {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [currentPage, slides.length]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openLightbox = (image) => {
    setLightboxImage(image);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxImage(null);
  };

  const navigateTo = (page, data = null) => {
    setCurrentPage(page);
    if (page === 'collection') setSelectedCollection(data);
    if (page === 'product') {
      setSelectedProduct(data);
      setSelectedSize(data.sizes ? data.sizes[0].name : 'medium');
      setCartQuantity(1);
    }
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  };

  const getCurrentPrice = () => {
    if (selectedProduct?.sizes) {
      const size = selectedProduct.sizes.find(s => s.name === selectedSize);
      return size?.price || selectedProduct.price;
    }
    return selectedProduct?.price || 0;
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || currentPage !== 'home' ? 'bg-white shadow-sm' : 'bg-transparent'
        }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div
              onClick={() => navigateTo('home')}
              className={`text-xl tracking-wider font-light cursor-pointer transition-colors duration-300 ${scrolled || currentPage !== 'home' ? 'text-gray-900' : 'text-white drop-shadow-lg'
                }`}
            >
              PETER SANDERS
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {[
                { label: 'Work', page: 'work' },
                { label: 'About', page: 'about' },
                { label: 'Shop', page: 'shop' },
                { label: 'Exhibitions', page: 'exhibitions' },
                { label: 'Interviews', page: 'interviews' },
                { label: 'Contact', page: 'contact' }
              ].map((item) => (
                <button
                  key={item.page}
                  onClick={() => navigateTo(item.page)}
                  className={`text-sm tracking-wide hover:opacity-70 transition-opacity ${scrolled || currentPage !== 'home' ? 'text-gray-900' : 'text-white drop-shadow-lg'
                    }`}
                >
                  {item.label}
                </button>
              ))}
              <Search className={`w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity ${scrolled || currentPage !== 'home' ? 'text-gray-900' : 'text-white drop-shadow-lg'
                }`} />
              <ShoppingBag className={`w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity ${scrolled || currentPage !== 'home' ? 'text-gray-900' : 'text-white drop-shadow-lg'
                }`} />
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              {mobileMenuOpen ? (
                <X className={`w-6 h-6 ${scrolled || currentPage !== 'home' ? 'text-gray-900' : 'text-white drop-shadow-lg'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${scrolled || currentPage !== 'home' ? 'text-gray-900' : 'text-white drop-shadow-lg'}`} />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setMobileMenuOpen(false)} />
        )}

        {mobileMenuOpen && (
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-light">Menu</h2>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-6 h-6 text-gray-900" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-3">Navigation</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Home', page: 'home' },
                      { label: 'Work', page: 'work' },
                      { label: 'About', page: 'about' },
                      { label: 'Shop', page: 'shop' },
                      { label: 'Exhibitions', page: 'exhibitions' },
                      { label: 'Interviews', page: 'interviews' },
                      { label: 'Contact', page: 'contact' }
                    ].map((item) => (
                      <button
                        key={item.page}
                        onClick={() => navigateTo(item.page)}
                        className={`block w-full text-left text-base font-light hover:text-gray-600 transition-colors ${currentPage === item.page ? 'text-gray-900 font-normal' : 'text-gray-700'
                          }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-3">Collections</h3>
                  <div className="space-y-3">
                    {collections.map((collection) => (
                      <button
                        key={collection.id}
                        onClick={() => navigateTo('collection', collection)}
                        className="block w-full text-left text-sm font-light text-gray-700 hover:text-gray-900 transition-colors"
                      >
                        {collection.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <div className="flex gap-4">
                    <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                      <Search className="w-4 h-4" />
                      Search
                    </button>
                    <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                      <ShoppingBag className="w-4 h-4" />
                      Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {currentPage === 'home' && (
        <div>
          <section className="relative h-screen overflow-hidden">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${slide.color}`} />

                <div
                  className="absolute inset-0 flex items-end justify-center pb-24 cursor-pointer"
                  onMouseEnter={() => setShowCaption(true)}
                  onMouseLeave={() => setShowCaption(false)}
                >
                  <div className={`text-center text-white transition-all duration-500 px-6 ${showCaption ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}>
                    <h2 className="text-3xl md:text-4xl font-light mb-2">{slide.title}</h2>
                    <p className="text-sm md:text-base font-light tracking-wide opacity-90">{slide.location}</p>
                    <p className="text-xs md:text-sm font-light tracking-wide opacity-70 mt-2 max-w-md mx-auto">
                      {slide.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:opacity-70 transition-opacity z-10"
            >
              <ChevronLeft className="w-10 h-10 drop-shadow-lg" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:opacity-70 transition-opacity z-10"
            >
              <ChevronRight className="w-10 h-10 drop-shadow-lg" />
            </button>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                    }`}
                />
              ))}
            </div>
          </section>

          <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
                A photographic journey shaped by faith and tradition
              </h2>
              <p className="text-lg md:text-xl font-light leading-relaxed text-gray-600">
                Over more than five decades, Peter Sanders has photographed daily life and sacred moments across the Muslim world, reflecting a civilization rooted in compassion, dignity, and continuity.
              </p>
            </div>
          </section>

          <section className="py-24 px-6 bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-light mb-12 text-center text-white">
                Featured Books
              </h2>

              {/* Three Books in Grid */}
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Heaven, Earth and Ten Thousand Things */}
                <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg hover:bg-white/10 transition-all duration-300 cursor-pointer" onClick={() => navigateTo('product', products[0])}>
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0">
                      <div className="w-32 aspect-[3/4] bg-gradient-to-br from-amber-900 to-orange-950 shadow-xl">
                        <div className="h-full flex items-center justify-center">
                          <div className="text-white/20 text-xs font-light">Book Cover</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-white flex-1">
                      <h3 className="text-lg font-light mb-2 leading-tight">
                        HEAVEN, EARTH and THE TEN THOUSAND THINGS
                      </h3>
                      <p className="text-sm font-light mb-3 opacity-90">
                        The Lives of the Muslims in China
                      </p>
                      <p className="text-xs font-light opacity-75 mb-4">
                        New book by Peter Sanders.
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateTo('product', products[0]);
                        }}
                        className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 text-sm font-light transition-colors"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>

                {/* Meetings with Mountains */}
                <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg hover:bg-white/10 transition-all duration-300 cursor-pointer" onClick={() => navigateTo('product', products[1])}>
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0">
                      <div className="w-32 aspect-[3/4] bg-gradient-to-br from-teal-900 to-cyan-950 shadow-xl">
                        <div className="h-full flex items-center justify-center">
                          <div className="text-white/20 text-xs font-light">Book Cover</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-white flex-1">
                      <h3 className="text-lg font-light mb-2 leading-tight">
                        MEETINGS WITH MOUNTAINS
                      </h3>
                      <p className="text-sm font-light mb-3 opacity-90">
                        Encounters with Saints and Sages of Spirit, Soul, Heart, Earth, and Stars.
                      </p>
                      <p className="text-xs font-light opacity-75 mb-4">
                        Now available in print.
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateTo('product', products[1]);
                        }}
                        className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 text-sm font-light transition-colors"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>

                {/* In the Name of God */}
                <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg hover:bg-white/10 transition-all duration-300 cursor-pointer" onClick={() => navigateTo('product', products[4])}>
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0">
                      <div className="w-32 aspect-[3/4] bg-gradient-to-br from-emerald-900 to-teal-950 shadow-xl">
                        <div className="h-full flex items-center justify-center">
                          <div className="text-white/20 text-xs font-light">Book Cover</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-white flex-1">
                      <h3 className="text-lg font-light mb-2 leading-tight">
                        IN THE NAME OF GOD
                      </h3>
                      <p className="text-sm font-light mb-3 opacity-90">
                        A photographic journey through the holiest sites of Islam.
                      </p>
                      <p className="text-xs font-light opacity-75 mb-4">
                        Classic collection now on sale.
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateTo('product', products[4]);
                        }}
                        className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 text-sm font-light transition-colors"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-24 px-6 bg-gray-50">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <h2 className="text-3xl md:text-4xl font-light mb-2">Collections</h2>
                  <p className="text-gray-600 font-light">Explore photographic series by region and theme</p>
                </div>
                <button
                  onClick={() => navigateTo('work')}
                  className="hidden md:block text-sm hover:opacity-70 transition-opacity border-b border-gray-900 pb-1"
                >
                  View All →
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
                {collections.slice(0, 4).map((collection) => (
                  <div
                    key={collection.id}
                    className="group cursor-pointer"
                    onClick={() => navigateTo('collection', collection)}
                  >
                    <div className={`aspect-square bg-gradient-to-br ${collection.color} mb-4 overflow-hidden rounded`}>
                      <div className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <h3 className="text-lg font-light mb-1 group-hover:opacity-70 transition-opacity">
                      {collection.name}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {currentPage === 'work' && (
        <div className="pt-24 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-4xl font-light mb-16">Collections</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {collections.map((collection) => (
                <div
                  key={collection.id}
                  className="cursor-pointer"
                  onClick={() => navigateTo('collection', collection)}
                >
                  <div className={`aspect-square bg-gradient-to-br ${collection.color} mb-4`} />
                  <h3 className="text-xl font-light">{collection.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {currentPage === 'collection' && selectedCollection && (
        <div className="pt-24 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <button onClick={() => navigateTo('work')} className="mb-8 flex items-center text-gray-600">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <h1 className="text-4xl font-light mb-16">{selectedCollection.name}</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {generateGalleryImages(selectedCollection.id).map((img) => (
                <div key={img.id} onClick={() => openLightbox(img)} className="cursor-pointer relative overflow-hidden group">
                  {img.image ? (
                    <img src={img.image} alt={img.title} className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className={`aspect-square bg-gradient-to-br ${img.color}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {currentPage === 'about' && (
        <div className="pt-24 pb-24 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 mb-16">
              {/* Photo placeholder */}
              <div className="flex justify-center md:justify-start">
                <div className="w-full max-w-md aspect-[3/4] bg-gradient-to-br from-slate-700 to-gray-900 shadow-2xl">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-white/20 text-lg font-light">Peter Sanders Photo</div>
                  </div>
                </div>
              </div>

              {/* Title and intro */}
              <div className="flex flex-col justify-center">
                <h1 className="text-4xl md:text-5xl font-light mb-6 leading-tight">About Peter Sanders</h1>
                <p className="text-xl font-light leading-relaxed text-gray-700">
                  Peter Sanders is widely regarded as one of the most important photographers of the Muslim world. For more than 55 years, he has created over half a million images that reflect a living, traditional civilization rooted in warmth, humanity, and compassion.
                </p>
              </div>
            </div>

            {/* Full biography */}
            <div className="max-w-4xl mx-auto space-y-6 text-lg font-light leading-relaxed text-gray-700">
              <p>
                He began his career in the mid-1960s as one of London's leading rock and roll photographers. His portraits of figures such as Jimi Hendrix, Bob Dylan, and the Rolling Stones are now considered defining works of that era. These early years became a springboard for extensive travels through India and later Morocco, where he began documenting religious life and spiritual traditions. In 1971, he photographed the Hajj after receiving a rare permission granted to very few Westerners at the time.
              </p>

              <p>
                Peter's outward travels unfolded alongside a deep personal spiritual journey. This parallel path led him to document the Islamic world with rare depth and sensitivity, capturing its people, architecture, landscapes, and cultural life. The insight gained through this lifelong exploration informs his work and allows his photographs to convey an authentic understanding of their subjects. In recent years, Peter has continued to contribute to greater spiritual awareness and cross-cultural understanding of Islam in the Western world. In recognition of his influence, he received the 'Fashion and Islamic Art 2013' award from HH Sheikh Mohammed Bin Rashid Al Maktoum in Dubai.
              </p>

              <p>
                Peter has completed and published several major works, including the fifty-year project <em>Meetings with Mountains, Encounters with Saints and Sages of the Islamic World</em>, with a foreword by His Holiness the Dalai Lama. His most recent book, <em>Heaven, Earth and the 10,000 Things: The Lives of the Muslims of China</em>, stands as a significant contribution to the visual and cultural documentation of Muslim communities in China. He is currently collaborating on a series of monographs focused on individual saintly exemplars, exploring their lives as sources of guidance and inspiration.
              </p>

              <p>
                He continues to travel widely, present his work through exhibitions and lectures, and regularly lead international photographic workshops, <em>The Art of Seeing</em>, with young people in historic and culturally significant locations.
              </p>

              <p>
                As a result of his lifelong contribution, Peter has been named one of the 500 most influential Muslims in the world.
              </p>

              <p>
                He serves as a permanent Ambassador for the charity MOSAIC, founded by HRH Prince Charles, and previously served for five years on its Board of Trustees.
              </p>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'shop' && (
        <div className="pt-24 pb-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16 text-center">
              <h1 className="text-5xl md:text-6xl font-light mb-6">Shop</h1>
              <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto">
                Bring the stories of our world into your home.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group cursor-pointer"
                  onClick={() => navigateTo('product', product)}
                >
                  <div className="relative mb-3 overflow-hidden bg-gray-100">
                    {/* Primary placeholder */}
                    <div className={`aspect-square w-full bg-gradient-to-br ${product.color} transition-opacity duration-500 group-hover:opacity-0 flex items-center justify-center`}>
                      <div className="text-white/20 text-xs font-light">Product Image</div>
                    </div>

                    {/* Secondary placeholder on hover */}
                    <div className={`aspect-square w-full bg-gradient-to-br ${product.color} absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center`}>
                      <div className="absolute inset-0 bg-black/10" />
                      <div className="text-white/20 text-xs font-light">Product Image</div>
                    </div>

                    {/* Sale badge */}
                    {product.onSale && (
                      <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-0.5 text-xs font-light z-10">
                        Sale
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-light leading-tight group-hover:text-gray-600 transition-colors line-clamp-2">
                      {product.title}
                    </h3>

                    <p className="text-sm text-gray-600 font-light">
                      {product.type === 'Limited Print' && product.sizes ? (
                        `From €${product.sizes[0].price}`
                      ) : product.onSale ? (
                        <>
                          <span className="line-through mr-1 text-xs">€{product.originalPrice}</span>
                          <span>€{product.price}</span>
                        </>
                      ) : (
                        `€${product.price}`
                      )}
                    </p>

                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      {product.type}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {currentPage === 'product' && selectedProduct && (
        <div className="pt-24 pb-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <button
              onClick={() => navigateTo('shop')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-12 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="font-light">Back to Shop</span>
            </button>

            <div className="grid md:grid-cols-2 gap-16">
              {/* Product image */}
              <div className="sticky top-24 h-fit">
                <div className={`aspect-square w-full bg-gradient-to-br ${selectedProduct.color} shadow-xl flex items-center justify-center`}>
                  <div className="text-white/20 text-lg font-light">Product Image</div>
                </div>
              </div>

              {/* Product details */}
              <div>
                <div className="mb-8">
                  <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">{selectedProduct.type}</p>
                  <h1 className="text-4xl md:text-5xl font-light mb-3 leading-tight">{selectedProduct.title}</h1>
                  {selectedProduct.subtitle && (
                    <p className="text-xl text-gray-600 font-light mb-8">{selectedProduct.subtitle}</p>
                  )}

                  <div className="text-3xl font-light mb-8">
                    {selectedProduct.type === 'Limited Print' && selectedProduct.sizes ? (
                      `€${selectedProduct.sizes.find(s => s.name === selectedSize)?.price || selectedProduct.price}`
                    ) : selectedProduct.onSale ? (
                      <div className="flex items-center gap-4">
                        <span className="line-through text-2xl text-gray-400">€{selectedProduct.originalPrice}</span>
                        <span className="text-red-600">€{selectedProduct.price}</span>
                      </div>
                    ) : (
                      `€${selectedProduct.price}`
                    )}
                  </div>
                </div>

                <p className="text-gray-700 font-light mb-8 text-lg leading-relaxed">
                  {selectedProduct.description}
                </p>

                {selectedProduct.type === 'Limited Print' && selectedProduct.sizes && (
                  <div className="mb-8">
                    <label className="block text-base font-light mb-4">Select Size</label>
                    <div className="space-y-3">
                      {selectedProduct.sizes.map((size) => (
                        <button
                          key={size.name}
                          onClick={() => setSelectedSize(size.name)}
                          className={`w-full text-left px-6 py-4 border-2 transition-all ${selectedSize === size.name
                              ? 'border-gray-900 bg-gray-50'
                              : 'border-gray-200 hover:border-gray-400'
                            }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-light text-lg">{size.label}</span>
                            <span className="font-light text-lg">€{size.price}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mb-8">
                  <label className="block text-base font-light mb-4">Quantity</label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setCartQuantity(Math.max(1, cartQuantity - 1))}
                      className="w-12 h-12 border-2 border-gray-300 flex items-center justify-center hover:border-gray-900 transition-colors"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="w-16 text-center font-light text-xl">{cartQuantity}</span>
                    <button
                      onClick={() => setCartQuantity(cartQuantity + 1)}
                      className="w-12 h-12 border-2 border-gray-300 flex items-center justify-center hover:border-gray-900 transition-colors"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <button className="w-full bg-gray-900 text-white py-5 hover:bg-gray-700 transition-colors font-light text-lg mb-8 flex items-center justify-center gap-3">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>

                <div className="border-t border-gray-200 pt-8">
                  <h3 className="text-base font-light mb-4 uppercase tracking-wider text-gray-600">Product Details</h3>
                  <ul className="space-y-3 text-base text-gray-700 font-light">
                    {selectedProduct.specs.map((spec, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-gray-400 mt-1">•</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'exhibitions' && (
        <div className="pt-24 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <h1 className="text-4xl md:text-5xl font-light mb-4">Exhibitions</h1>
              <p className="text-lg text-gray-600 font-light">
                Selected exhibitions and gallery shows featuring Peter Sanders photography
              </p>
            </div>

            <div className="space-y-16">
              <div className="border-l-2 border-gray-300 pl-8">
                <p className="text-sm text-gray-500 mb-2">2024</p>
                <h3 className="text-2xl font-light mb-2">Islamic Art Museum, Malaysia</h3>
                <p className="text-gray-600 font-light mb-4">Major retrospective showcasing 50 years of photography</p>
                <p className="text-sm text-gray-600 font-light">Kuala Lumpur • March - September 2024</p>
              </div>

              <div className="border-l-2 border-gray-300 pl-8">
                <p className="text-sm text-gray-500 mb-2">2023</p>
                <h3 className="text-2xl font-light mb-2">British Museum, London</h3>
                <p className="text-gray-600 font-light mb-4">Heaven, Earth and the Ten Thousand Things exhibition</p>
                <p className="text-sm text-gray-600 font-light">London • October 2023 - January 2024</p>
              </div>

              <div className="border-l-2 border-gray-300 pl-8">
                <p className="text-sm text-gray-500 mb-2">2022</p>
                <h3 className="text-2xl font-light mb-2">Dubai Museum of Contemporary Art</h3>
                <p className="text-gray-600 font-light mb-4">Sacred Spaces: Photography of the Muslim World</p>
                <p className="text-sm text-gray-600 font-light">Dubai • June - November 2022</p>
              </div>

              <div className="border-l-2 border-gray-300 pl-8">
                <p className="text-sm text-gray-500 mb-2">2021</p>
                <h3 className="text-2xl font-light mb-2">National Geographic Gallery, Washington DC</h3>
                <p className="text-gray-600 font-light mb-4">Meetings with Mountains special exhibition</p>
                <p className="text-sm text-gray-600 font-light">Washington DC • April - August 2021</p>
              </div>

              <div className="border-l-2 border-gray-300 pl-8">
                <p className="text-sm text-gray-500 mb-2">2019</p>
                <h3 className="text-2xl font-light mb-2">Louvre Abu Dhabi</h3>
                <p className="text-gray-600 font-light mb-4">Islamic Heritage Through the Lens</p>
                <p className="text-sm text-gray-600 font-light">Abu Dhabi • September 2019 - February 2020</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'interviews' && (
        <div className="pt-24 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <h1 className="text-4xl md:text-5xl font-light mb-4">Interviews and Features</h1>
              <p className="text-lg text-gray-600 font-light">
                Selected interviews, articles, and media appearances
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                <p className="text-sm text-gray-500 mb-2">BBC World Service • 2024</p>
                <h3 className="text-xl font-light mb-4">A Life Behind the Lens</h3>
                <p className="text-gray-600 font-light mb-4">
                  In-depth conversation about six decades documenting Islamic culture and spirituality
                </p>
                <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                  Listen to Interview →
                </button>
              </div>

              <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                <p className="text-sm text-gray-500 mb-2">The Guardian • 2023</p>
                <h3 className="text-xl font-light mb-4">Capturing Faith Across Continents</h3>
                <p className="text-gray-600 font-light mb-4">
                  Feature on the new book and reflections on a photographic journey
                </p>
                <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                  Read Article →
                </button>
              </div>

              <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                <p className="text-sm text-gray-500 mb-2">Al Jazeera • 2023</p>
                <h3 className="text-xl font-light mb-4">The Art of Seeing: A Masterclass</h3>
                <p className="text-gray-600 font-light mb-4">
                  Documentary following Peter's photography workshops across the Muslim world
                </p>
                <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                  Watch Documentary →
                </button>
              </div>

              <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                <p className="text-sm text-gray-500 mb-2">Aramco World • 2022</p>
                <h3 className="text-xl font-light mb-4">When the Mountains Trust You</h3>
                <p className="text-gray-600 font-light mb-4">
                  Profile exploring Peter's unique approach to spiritual photography
                </p>
                <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                  Read Profile →
                </button>
              </div>

              <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                <p className="text-sm text-gray-500 mb-2">National Geographic • 2021</p>
                <h3 className="text-xl font-light mb-4">Documenting the Silk Road</h3>
                <p className="text-gray-600 font-light mb-4">
                  Feature story on decades of photographing Central Asian Muslim communities
                </p>
                <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                  Read Story →
                </button>
              </div>

              <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                <p className="text-sm text-gray-500 mb-2">TED Talks • 2020</p>
                <h3 className="text-xl font-light mb-4">Photography as Cultural Bridge</h3>
                <p className="text-gray-600 font-light mb-4">
                  TEDx talk on using photography to foster understanding between cultures
                </p>
                <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                  Watch Talk →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="pt-24 pb-24">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-16 text-center">
              <h1 className="text-4xl md:text-5xl font-light mb-4">Contact Us</h1>
              <p className="text-lg text-gray-600 font-light">
                Get in touch for inquiries, workshops, exhibitions, or print purchases
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div>
                <h3 className="text-xl font-light mb-4">General Inquiries</h3>
                <p className="text-gray-600 font-light mb-2">Email: info@petersanders.com</p>
                <p className="text-gray-600 font-light">Phone: +44 (0) 20 1234 5678</p>
              </div>

              <div>
                <h3 className="text-xl font-light mb-4">Workshop Inquiries</h3>
                <p className="text-gray-600 font-light mb-2">Email: workshops@petersanders.com</p>
                <p className="text-gray-600 font-light">Learn about The Art of Seeing workshops</p>
              </div>

              <div>
                <h3 className="text-xl font-light mb-4">Print Sales</h3>
                <p className="text-gray-600 font-light mb-2">Email: prints@petersanders.com</p>
                <p className="text-gray-600 font-light">Limited edition fine art prints</p>
              </div>

              <div>
                <h3 className="text-xl font-light mb-4">Exhibition and Licensing</h3>
                <p className="text-gray-600 font-light mb-2">Email: exhibitions@petersanders.com</p>
                <p className="text-gray-600 font-light">Curatorial and licensing requests</p>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-light mb-6">Send us a message</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-light mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-light mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-light mb-2">Subject</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-light mb-2">Message</label>
                  <textarea
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gray-900 text-white py-4 hover:bg-gray-700 transition-colors font-light"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {lightboxOpen && lightboxImage && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button onClick={closeLightbox} className="absolute top-6 right-6 text-white">
            <X className="w-8 h-8" />
          </button>
          <div className="relative">
            {lightboxImage.image ? (
              <img src={lightboxImage.image} alt={lightboxImage.title} className="max-w-full max-h-[90vh] object-contain" />
            ) : (
              <div className={`max-w-4xl aspect-square bg-gradient-to-br ${lightboxImage.color}`} />
            )}
          </div>
        </div>
      )}

      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-lg font-light mb-4">Navigate</h3>
              <ul className="space-y-2 text-sm font-light opacity-80">
                <li><button onClick={() => navigateTo('work')} className="hover:opacity-70 transition-opacity">Work</button></li>
                <li><button onClick={() => navigateTo('about')} className="hover:opacity-70 transition-opacity">About</button></li>
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">Shop</button></li>
                <li><button onClick={() => navigateTo('exhibitions')} className="hover:opacity-70 transition-opacity">Exhibitions</button></li>
                <li><button onClick={() => navigateTo('interviews')} className="hover:opacity-70 transition-opacity">Interviews</button></li>
                <li><button onClick={() => navigateTo('contact')} className="hover:opacity-70 transition-opacity">Contact Us</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-light mb-4">Collections</h3>
              <ul className="space-y-2 text-sm font-light opacity-80">
                {collections.slice(0, 4).map((collection) => (
                  <li key={collection.id}>
                    <button
                      onClick={() => navigateTo('collection', collection)}
                      className="hover:opacity-70 transition-opacity text-left"
                    >
                      {collection.name}
                    </button>
                  </li>
                ))}
                <li className="pt-2">
                  <button
                    onClick={() => navigateTo('work')}
                    className="hover:opacity-70 transition-opacity text-left font-normal"
                  >
                    View All Collections →
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-light mb-4">Shop</h3>
              <ul className="space-y-2 text-sm font-light opacity-80">
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">Books</button></li>
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">Fine Art Prints</button></li>
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">All Products</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-light mb-4">Stay Connected</h3>
              <p className="text-sm font-light opacity-80 mb-4">
                Subscribe to receive updates
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:border-white/40"
                />
                <button className="bg-white text-gray-900 px-6 py-2 text-sm hover:bg-gray-200 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-sm font-light opacity-60">
            <p>© 2026 Peter Sanders Photography. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PeterSandersWebsite;