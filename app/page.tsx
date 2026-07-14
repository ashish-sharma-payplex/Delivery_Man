import { Hero } from '@/components/home/Hero';
import { Features } from '@/components/home/Features';
import { HowItWorks } from '@/components/home/HowItWorks';
import { VehicleTypes } from '@/components/home/VehicleTypes';
import { Testimonials } from '@/components/home/Testimonials';
import { DownloadApp } from '@/components/home/DownloadApp';
import { CallToAction } from '@/components/home/CallToAction';
import { RegistrationForm } from '@/components/home/RegistrationForm';
import { MilestoneCounter}  from '@/components/home/MilestoneCounter';
import { FAQ}  from '@/components/home/FAQ';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <div id="milestone">
        <MilestoneCounter />
      </div>
      <Features />
      
      <HowItWorks />
      <div id="calltoaction">
        <CallToAction />
      </div>
      {/* <RegistrationForm/> */}
      <div id="testimonials">
        <Testimonials />
      </div>
      <DownloadApp />
      <FAQ/>
     
    </div>
  );
}