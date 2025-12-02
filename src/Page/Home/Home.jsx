
import Hero from './HomeComponents/Hero';
import HomeComponents from './HomeComponents/HomeComponents';
import Components from './HomeComponents/Components';
import ComponentsCard from './HomeComponents/ComponentsCard';


import HomeSection from './HomeComponents/HomeSection';
import SectionHome from './HomeComponents/SectionHome';


const Home = () => {
  
    return (
        <div>
       
      
         <Hero></Hero>
        <div >
             
              <HomeComponents></HomeComponents>
             <ComponentsCard></ComponentsCard>
             <Components ></Components>
             <HomeSection></HomeSection>
             <SectionHome></SectionHome>
        </div>
      
        </div>
    );
};

export default Home;