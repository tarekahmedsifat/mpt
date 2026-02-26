import React, { useEffect } from 'react';
import {
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

// import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Mission from '../components/Mission';
import HowToHelp from '../components/HowToHelp';
import Footer from '../components/Footer';
import TransparencyPage from './Transparency';
import ImpactPage from './Impact';
import ArticlesPage from './Article';
import ArticleDetailsPage from './ArticleDetails';
import { Navbar } from '../components/Navbar';
import MCProjects from './MCProjects';
import MCProjectDetails from './MCProjectDetails';
import Carousel from '../components/CommunityComments';
import SuccessStories from '../components/SuccessStories';
import OnlineCourses from '../components/OnlineCourses';
import OnlineCoursesDetails from '../components/OnlineCourseDetails';
import FamilyPage from './FamilyMenber';
import Projects from '../components/Projects';
import { WhoWeAre } from './WhoWeAre';
import { Constitution } from '../components/Constitution';
import FounderText from './FounderText';
import ScholarshipAmount from './ScholarshipAmount';
import ApplyForm from './ApplyForm';
import LetterFormat from './LetterFormat';
import HowToBeMP from './HowToBeMP';
import WorkingProcedure from './WorkingProcedure';
import MPBenefits from './MPBenefits';
import TargetStudents from './TargetStudents';
import McBenefits from './MCBenefits';
import ScholarshipManagement from './ScholarshipManagement';
import MPDay from './MPDay';
import FlipBook from './FlipBook';
import Page404 from './Page404';

export default function Home() {
  const location = useLocation();
  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Mission />
                <HowToHelp />
                {/* <OngoingEvent /> */}
                <Projects />
                <OnlineCourses />
                <MCProjects />
                {/* <Causes /> */}
                <SuccessStories />
                <Carousel />
              </>
            }
          />
          <Route path="/transparency" element={<TransparencyPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:id" element={<ArticleDetailsPage />} />
          <Route path="/mcprojects" element={<MCProjects />} />
          <Route path="/mcprojects/:id" element={<MCProjectDetails />} />
          <Route path="/onlineCourse" element={<OnlineCourses />} />
          <Route path="/onlineCourse/:id" element={<OnlineCoursesDetails />} />
          <Route path="/family" element={<FamilyPage />} />
          <Route path='/about' element={<WhoWeAre />} />
          <Route path='/constitutions' element={<Constitution />} />
          <Route path='/foundertext' element={<FounderText />} />
          <Route path='/scholarshipAmount' element={<ScholarshipAmount />} />
          <Route path='/apply' element={<ApplyForm />} />  
          <Route path='/letterFormat' element={<LetterFormat />} />  
          <Route path='/how-to-be-mp' element={<HowToBeMP />} />   
          <Route path='/procedure' element={<WorkingProcedure />} />   
          <Route path='/mpbenefits' element={<MPBenefits />} />    
          <Route path='/mcbenefits' element={<McBenefits />} /> 
          <Route path='/targeted-students' element={<TargetStudents />} /> 
          <Route path='/scholarship-management' element={<ScholarshipManagement />} />  
          <Route path='/mpdays' element={<MPDay />} />   
          <Route path='/adommosikha' element={<FlipBook />} />    
          <Route path='*' element={<Page404 />} />          
        </Routes>
      </main>
      <Footer />
    </div>
  );
}