import React from 'react';
import RoommateEditForm from '../Component/RoommateEditForm';
import { Helmet } from 'react-helmet';

const RoomMateEditPage = () => {
    return (
        <div>
            <Helmet>
                <title>Room Mate Update Data</title>
            </Helmet>
            <RoommateEditForm></RoommateEditForm>
        </div>
    );
};

export default RoomMateEditPage;