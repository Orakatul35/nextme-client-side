import React from 'react';
import ListingDetails from '../Component/ListingDetails';
import { Helmet } from 'react-helmet';

const ListingDetailsPage = () => {
    return (
        <div className='mt-24'>
            <Helmet>
                <title>Listing Details</title>
            </Helmet>
            <ListingDetails></ListingDetails>
        </div>
    );
};

export default ListingDetailsPage;