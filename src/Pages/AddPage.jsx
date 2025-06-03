import React from 'react';
import Add from '../Component/Add';
import { Helmet } from 'react-helmet';

const AddPage = () => {
    return (
        <div>
            <Helmet>
                <title>Add listening</title>
            </Helmet>
            <Add></Add>
        </div>
    );
};

export default AddPage;