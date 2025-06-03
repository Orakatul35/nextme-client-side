import React from 'react';
import Login from '../Component/Login';
import { Helmet } from 'react-helmet';

const LoginPage = () => {
    return (
        <div>
            <Helmet>
                <title>Register & Login</title>
            </Helmet>
         <Login></Login>
        </div>
    );
};

export default LoginPage;