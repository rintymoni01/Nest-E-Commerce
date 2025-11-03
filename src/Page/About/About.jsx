import React from 'react';
import AboutComponents from './AboutComponents';
import AboutContainer from './AboutContainer';
import Contact from '../Contact/Contact';

const About = () => {
    return (
        <div>
           <AboutComponents></AboutComponents>
           <AboutContainer></AboutContainer>
           <div>
            <Contact></Contact>
           </div>
        </div>
    );
};

export default About;