import React from 'react';
import Contact from '../Component/Contact';
import { Helmet } from 'react-helmet';

const ContactPage = () => {
    return (
        <div>
            <Helmet>
                <title>Contacts</title>
            </Helmet>
            <Contact></Contact>
        </div>
    );
};

export default ContactPage;