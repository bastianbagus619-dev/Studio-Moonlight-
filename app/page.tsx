import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Get started by editing&nbsp;
          <code className="font-mono font-bold">app/page.tsx</code>
        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <a
            className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
            href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            By{' '}
            <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              className="dark:invert"
              width={100}
              height={24}
              priority
            />
          </a>
        </div>
      </div>

      <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px] z-[-1]">
        <Image
          className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] dark:invert"
          src="/next.svg"
          alt="Next.js Logo"
          width={180}
          height={37}
          priority
        />
      </div>

      <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-4 lg:text-left">
        <a
          href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Docs{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Find in-depth information about Next.js features and API.
          </p>
        </a>

        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Learn{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Learn about Next.js in an interactive course with&nbsp;quizzes!
          </p>
        </a>

        <a
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Templates{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Explore the Next.js 13 playground.
          </p>
        </a>

        <a
          href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Deploy{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Instantly deploy your Next.js site to a shareable URL with Vercel.
          </p>
        </a>
      </div>
    </main>
  );
}
'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { UtensilsCrossed, Star, Clock, MapPin, Phone, ChefHat, Heart, Award, Sparkles, ChevronDown, ArrowRight } from 'lucide-react'

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const menuRef = useRef<HTMLElement>(null)
  const reservationRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Update active section based on scroll position
      const sections = document.querySelectorAll('section[id]')
      const scrollPosition = window.scrollY + 100

      sections.forEach((section) => {
        const sectionElement = section as HTMLElement
        const sectionTop = sectionElement.offsetTop
        const sectionHeight = sectionElement.offsetHeight

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(section.id)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToMenu = () => {
    scrollToSection('menu')
  }

  const scrollToReservation = () => {
    scrollToSection('reservation')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <UtensilsCrossed className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-gold-gradient">SAGARA RASA</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('about')}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === 'about' ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === 'menu' ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection('why-us')}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === 'why-us' ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                Why Us
              </button>
              <button
                onClick={() => scrollToSection('gallery')}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === 'gallery' ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === 'testimonials' ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection('reservation')}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === 'reservation' ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                Contact
              </button>
            </div>
            <Button
              onClick={scrollToReservation}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Reserve Now
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10" />
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80"
            alt="Premium Indonesian Cuisine"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fadeInUp">
            <Badge className="mb-6 px-4 py-2 bg-primary/20 text-primary border-primary/30 text-sm">
              Premium Indonesian Fine Dining
            </Badge>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-gold-gradient">
              SAGARA RASA
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-8 font-light">
              Authentic Taste of Indonesia
            </p>
            <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Experience the finest flavors of the Indonesian archipelago in an elegant and sophisticated atmosphere
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={scrollToMenu}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg group"
              >
                <UtensilsCrossed className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                View Menu
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={scrollToReservation}
                size="lg"
                variant="outline"
                className="border-primary/50 hover:bg-primary/10 text-primary px-8 py-6 text-lg"
              >
                Make Reservation
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <ChevronDown className="h-8 w-8 text-primary" />
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Our Story</Badge>
              <h2 className="text-4xl sm:text-5xl font-bold text-gold-gradient">
                A Journey Through Indonesia's Rich Culinary Heritage
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded with a passion for authentic Indonesian flavors, Sagara Rasa brings the finest elements of Nusantara cuisine to the heart of Jakarta. Our commitment to excellence begins with carefully selected ingredients sourced from local farmers and premium suppliers across the archipelago.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe that every dish tells a story—a story of tradition, culture, and the diverse flavors that make Indonesian cuisine truly extraordinary. Our culinary philosophy honors these traditions while presenting them in a refined, modern context.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="text-center p-6 bg-card rounded-lg border border-border">
                  <Award className="h-10 w-10 mx-auto mb-2 text-primary" />
                  <h3 className="text-3xl font-bold text-gold-gradient">15+</h3>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
                <div className="text-center p-6 bg-card rounded-lg border border-border">
                  <Star className="h-10 w-10 mx-auto mb-2 text-primary" />
                  <h3 className="text-3xl font-bold text-gold-gradient">50K+</h3>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl premium-card">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                  alt="Sagara Rasa Interior"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-6 -right-6 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Signature Menu Section */}
      <section id="menu" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Our Specialties</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-gold-gradient mb-4">
              Signature Menu
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Each dish is crafted with passion, using premium ingredients and traditional cooking techniques passed down through generations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Menu Item 1 */}
            <Card className="premium-card bg-card border-border overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80"
                  alt="Rendang Premium"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">Best Seller</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gold-gradient">Rendang Premium</h3>
                <p className="text-muted-foreground mb-4">
                  Slow-cooked beef in rich coconut milk and exotic spices from West Sumatra
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">Rp 285.000</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Menu Item 2 */}
            <Card className="premium-card bg-card border-border overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=600&q=80"
                  alt="Iga Bakar Nusantara"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">Chef's Choice</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gold-gradient">Iga Bakar Nusantara</h3>
                <p className="text-muted-foreground mb-4">
                  Grilled ribs with sweet soy glaze and authentic Indonesian BBQ spices
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">Rp 320.000</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Menu Item 3 */}
            <Card className="premium-card bg-card border-border overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80"
                  alt="Nasi Rempah Laut"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gold-gradient">Nasi Rempah Laut</h3>
                <p className="text-muted-foreground mb-4">
                  Aromatic rice with fresh seafood medley and coastal spices
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">Rp 245.000</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Menu Item 4 */}
            <Card className="premium-card bg-card border-border overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=600&q=80"
                  alt="Sate Maranggi"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gold-gradient">Sate Maranggi</h3>
                <p className="text-muted-foreground mb-4">
                  Premium beef skewers marinated in traditional Sundanese spices
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">Rp 195.000</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Menu Item 5 */}
            <Card className="premium-card bg-card border-border overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80"
                  alt="Traditional Drinks"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">Signature</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gold-gradient">Modern Traditional Drinks</h3>
                <p className="text-muted-foreground mb-4">
                  Es Teler, Wedang Jahe, and other traditional beverages with modern twist
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">Rp 75.000</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Menu Item 6 */}
            <Card className="premium-card bg-card border-border overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80"
                  alt="Indonesian Dessert"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gold-gradient">Dessert Selection</h3>
                <p className="text-muted-foreground mb-4">
                  Es Pisang Ijo, Klepon, and other sweet Indonesian delicacies
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">Rp 95.000</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Our Excellence</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-gold-gradient mb-4">
              Why Choose Sagara Rasa
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to delivering an exceptional dining experience that exceeds expectations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="premium-card bg-card border-border p-8 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gold-gradient">Premium Ingredients</h3>
              <p className="text-muted-foreground">
                We source only the finest quality ingredients from trusted local farmers and premium suppliers, ensuring every dish meets our exacting standards
              </p>
            </Card>

            <Card className="premium-card bg-card border-border p-8 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                <ChefHat className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gold-gradient">Professional Chefs</h3>
              <p className="text-muted-foreground">
                Our culinary team consists of award-winning chefs with decades of experience in Indonesian cuisine, bringing passion and expertise to every creation
              </p>
            </Card>

            <Card className="premium-card bg-card border-border p-8 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                <Heart className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gold-gradient">Exclusive Service</h3>
              <p className="text-muted-foreground">
                From the moment you step in, our dedicated team provides personalized, attentive service that makes every visit special and memorable
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Visual Journey</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-gold-gradient mb-4">
              Our Gallery
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A glimpse into our exquisite dishes and elegant dining atmosphere
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="col-span-2 row-span-2 premium-card">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"
                alt="Fine Dining Interior"
                className="w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
            </div>
            <div className="premium-card">
              <img
                src="https://images.unsplash.com/photo-1551218372-a8789b81b253?w=400&q=80"
                alt="Chef Plating"
                className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
            </div>
            <div className="premium-card">
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80"
                alt="Dish Presentation"
                className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
            </div>
            <div className="premium-card">
              <img
                src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80"
                alt="Food Detail"
                className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
            </div>
            <div className="premium-card">
              <img
                src="https://images.unsplash.com/photo-1482049016gy8-5165934234e2?w=400&q=80"
                alt="Table Setting"
                className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
            </div>
            <div className="col-span-2 premium-card">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"
                alt="Plated Dish"
                className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
            </div>
            <div className="col-span-2 premium-card">
              <img
                src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80"
                alt="Special Dish"
                className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Customer Love</Badge>
            <h2 className="text-4xl sm:text-5xl font-bold text-gold-gradient mb-4">
              What Our Guests Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real experiences from our valued customers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="premium-card bg-card border-border p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">
                "The Rendang was absolutely divine! Perfect balance of spices and incredibly tender. The atmosphere is elegant and the service was impeccable. Will definitely be coming back!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">AR</span>
                </div>
                <div>
                  <h4 className="font-bold">Andi Rahman</h4>
                  <p className="text-sm text-muted-foreground">Business Executive</p>
                </div>
              </div>
            </Card>

            <Card className="premium-card bg-card border-border p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">
                "Best Indonesian fine dining experience in Jakarta! The Iga Bakar Nusantara is to die for. The presentation is beautiful and the flavors are authentic yet refined. Highly recommended!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">SP</span>
                </div>
                <div>
                  <h4 className="font-bold">Siti Permata</h4>
                  <p className="text-sm text-muted-foreground">Food Blogger</p>
                </div>
              </div>
            </Card>

            <Card className="premium-card bg-card border-border p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">
                "We celebrated our anniversary here and it was perfect. The staff went above and beyond, and the food was outstanding. A truly memorable evening in a stunning setting!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">BW</span>
                </div>
                <div>
                  <h4 className="font-bold">Budi Widjaja</h4>
                  <p className="text-sm text-muted-foreground">Restaurant Enthusiast</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact & Reservation Section */}
      <section id="reservation" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">Contact Us</Badge>
                <h2 className="text-4xl sm:text-5xl font-bold text-gold-gradient mb-4">
                  Make a Reservation
                </h2>
                <p className="text-lg text-muted-foreground">
                  Reserve your table today and experience the finest Indonesian cuisine
                </p>
              </div>

              <Card className="bg-card border-border p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
                    <p className="text-muted-foreground">+62 812-3456-7890</p>
                    <p className="text-sm text-primary mt-1">Click to reserve via WhatsApp</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Location</h3>
                    <p className="text-muted-foreground">
                      Jl. Sudirman Kav. 50<br />
                      Jakarta Selatan, Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Opening Hours</h3>
                    <p className="text-muted-foreground">
                      Lunch: 10:00 - 15:00<br />
                      Dinner: 17:00 - 22:00
                    </p>
                    <p className="text-sm text-primary mt-1">Open 7 Days a Week</p>
                  </div>
                </div>
              </Card>

              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg"
                onClick={() => window.open('https://wa.me/6281234567890', '_blank')}
              >
                <Phone className="mr-2 h-5 w-5" />
                Reserve via WhatsApp
              </Button>
            </div>

            <Card className="bg-card border-border p-8">
              <h3 className="text-2xl font-bold mb-6 text-gold-gradient">Quick Reservation</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Name</label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+62 8XX-XXXX-XXXX"
                    className="w-full px-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Date</label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Time</label>
                    <select className="w-full px-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="">Select Time</option>
                      <option value="10:00">10:00</option>
                      <option value="11:00">11:00</option>
                      <option value="12:00">12:00</option>
                      <option value="13:00">13:00</option>
                      <option value="14:00">14:00</option>
                      <option value="17:00">17:00</option>
                      <option value="18:00">18:00</option>
                      <option value="19:00">19:00</option>
                      <option value="20:00">20:00</option>
                      <option value="21:00">21:00</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Number of Guests</label>
                  <select className="w-full px-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="">Select Guests</option>
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                    <option value="5">5 People</option>
                    <option value="6">6 People</option>
                    <option value="7-10">7-10 People</option>
                    <option value="10+">10+ People</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Special Requests</label>
                  <textarea
                    placeholder="Any dietary restrictions or special requests..."
                    rows={3}
                    className="w-full px-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg"
                  onClick={() => {
                    alert('Thank you for your reservation request! We will contact you shortly to confirm.')
                  }}
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Submit Reservation
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <UtensilsCrossed className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold text-gold-gradient">SAGARA RASA</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Authentic Taste of Indonesia
              </p>
              <p className="text-sm text-muted-foreground">
                Experience the finest Indonesian cuisine in an elegant atmosphere
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-gold-gradient">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => scrollToSection('about')} className="text-muted-foreground hover:text-primary transition-colors">
                    About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('menu')} className="text-muted-foreground hover:text-primary transition-colors">
                    Menu
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('gallery')} className="text-muted-foreground hover:text-primary transition-colors">
                    Gallery
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('testimonials')} className="text-muted-foreground hover:text-primary transition-colors">
                    Reviews
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-gold-gradient">Contact</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Jakarta, Indonesia
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" />
                  +62 812-3456-7890
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  10:00 - 22:00
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-gold-gradient">Hours</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <span className="font-medium">Mon - Fri:</span>
                  <br />
                  10:00 - 22:00
                </li>
                <li>
                  <span className="font-medium">Saturday:</span>
                  <br />
                  10:00 - 22:00
                </li>
                <li>
                  <span className="font-medium">Sunday:</span>
                  <br />
                  10:00 - 22:00
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center">
            <p className="text-muted-foreground">
              © {new Date().getFullYear()} Sagara Rasa. All rights reserved. Crafted with ❤️ in Jakarta
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}