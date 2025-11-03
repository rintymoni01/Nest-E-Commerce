
import Hero from './HomeComponents/Hero';
import HomeComponents from './HomeComponents/HomeComponents';
import Components from './HomeComponents/Components';
import ComponentsCard from './HomeComponents/ComponentsCard';
import TopHeader from '../../Components/Sheard/Header/TopHeader';
import Header from '../../Components/Sheard/Header/Header';


const Home = () => {
  
    return (
        <div>
        <TopHeader></TopHeader>
        <Header></Header>
         <Hero></Hero>
         <HomeComponents></HomeComponents>
        <div >
             <Components ></Components>
             <ComponentsCard></ComponentsCard>
             
        </div>
      
        </div>
    );
};

export default Home;