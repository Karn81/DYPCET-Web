import React from 'react';
import Hero from './Hero';
import Highlights from './Highlights';
import Awards from './Awards';
import MapSection from './MapSection';

function HomePage() {
    return ( 
        <>
            <Hero />
            <Highlights />
            <Awards/>
            <MapSection />
        </>
     );
}

export default HomePage;