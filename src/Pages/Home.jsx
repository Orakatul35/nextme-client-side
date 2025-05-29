import React from 'react';
import Banner from '../Component/Banner';
import Service from '../Component/Service';
import Listings from '../Component/Listings';
import Review from '../Component/Review';
const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Service></Service>
            <Listings></Listings>
            <Review></Review>
        </div>
    );
};

export default Home;