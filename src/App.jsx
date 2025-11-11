import './App.css'
import Header from './components/header/Header';
import { Features } from './components/features/Features';
import { Courses } from './components/courses/Courses';
import { LearningPaths } from './components/learningPaths/LearningPaths';
import { Testimonials } from './components/testimonials/Testimonials';
import { CTA } from './components/cta/CTA';
import { Footer } from './components/footer/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black w-full">
      <Header />
      <Features />
      <Courses />
      <LearningPaths />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
