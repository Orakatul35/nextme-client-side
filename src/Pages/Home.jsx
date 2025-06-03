import React from 'react';
import Banner from '../Component/Banner';
import Service from '../Component/Service';
import Listings from '../Component/Listings';
import Review from '../Component/Review';
import { Helmet } from 'react-helmet';
const Home = () => {
    return (
        <div>
            <Helmet>
                <title>Home</title>
            </Helmet>
            <Banner></Banner>
            <Service></Service>
            <Listings></Listings>
            <Review></Review>
        </div>
    );
};

export default Home;