
import CloudSearch from "../components/business-phone-system/CloudSearch";
import GetStarted from "../components/business-phone-system/HeroSection";
import Telephony from "../components/shared/Telephony";
import { businessSteps } from "../constants/businessSteps";
import AiPoweredCall from "./pages/AiPoweredCall";
import ChooseNumber from "./pages/ChooseNumber";
import ComparisonOfTop from "./pages/ComparisonOfTop";
import Details from "./pages/Details";
import Faq from "./pages/Faq";
import Features from "./pages/Features";
import Footer from "./pages/Footer";
import Integration from "./pages/Integration";
import PhoneNumbers from "./pages/PhoneNumbers";
import Steps from "./pages/Steps";
import Transform from "./pages/Transform";
import TypesOfBusiness from "./pages/TypesOfBusiness";
import Youtube from "./pages/Youtube";


export default function Home() {
  return (
    <div className="bg-white py-20">
     <GetStarted
     topH1 = "BUSINESS PHONE SYSTEM"
     title= "Get a Virtual Business Phone System for Your Office"
     paragraph="Modernize your office telephony with Calilio — the VoIP-powered virtual phone system for businesses of all sizes. The virtual business phone system allows you to make and manage calls over the internet without physical phone lines."
     paragraph2="Stay connected, reduce costs, and manage calls from anywhere, on any device."

      />
     <Telephony /> 
     <CloudSearch 
        title="Own Cloud-based Business Phone Numbers At An Affordable Price"
        subtitle="Expand your business’s reach with feature-rich cloud business phone numbers at an affordable price. Choose local, mobile, or toll-free numbers to establish a global presence without setting up physical offices there."
     
     />
     <Steps title='How Do You Port Your Phone Number to Calilio?' paragraph="Phone number porting is easy with Calilio. Follow these simple steps to transfer your current number to our cloud phone system." steps={businessSteps}/>
     <Youtube />
     <TypesOfBusiness />
     <ChooseNumber />
     <Features />
     <AiPoweredCall />
     <ComparisonOfTop />
     <Integration />
     <Faq />
     <Transform />
     <PhoneNumbers />
     <Details />
     <Footer />
    </div>
  );

}