import React from 'react';
import About from '../Component/About';
import { Helmet } from 'react-helmet';

const AboutPage = () => {
    return (
        <div>
            <Helmet>
                <title>About</title>
            </Helmet>
            <About></About>
        </div>
    );
};

export default AboutPage;