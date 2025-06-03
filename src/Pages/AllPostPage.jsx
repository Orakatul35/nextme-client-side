import React from 'react';
import AllPost from '../Component/AllPost';
import { Helmet } from 'react-helmet';

const AllPostPage = () => {
    return (
        <div>
            <Helmet>
                <title>All Post</title>
            </Helmet>
            <AllPost></AllPost>
        </div>
    );
};

export default AllPostPage;