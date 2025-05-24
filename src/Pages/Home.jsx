import React from 'react';
import Banner from '../Component/Banner';
import Service from '../Component/Service';
import Listings from '../Component/Listings';
const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Service></Service>
            <Listings></Listings>
        </div>
    );
};

export default Home;