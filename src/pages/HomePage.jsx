import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import Hero from '../components/home/Hero.jsx';
import ServicesGrid from '../components/home/ServicesGrid.jsx';
import FeatureCards from '../components/home/FeatureCards.jsx';
import Stats from '../components/home/Stats.jsx';
import ContactSection from '../components/home/ContactSection.jsx';
import '../components/home/home.css';

// الصفحة الرئيسية = تجميع الأقسام بالترتيب (شاشات 10 → 14 تحت بعض مع Scroll).
// الصفحة نفسها ما فيهاش منطق، بس بترتب المكوّنات، وده بيخلي الصيانة سهلة.
export default function HomePage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <ServicesGrid />
        <FeatureCards />
        <Stats />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
