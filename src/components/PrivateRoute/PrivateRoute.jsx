import React, { useContext } from 'react';
import { AuthContext } from '../AuthContext/AuthContext';
import { Navigate } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user,loading} = useContext(AuthContext)

    if(loading) return <p>loading .....</p>
    
    if(user){
        return children
    }
   else return <Navigate to='/login'></Navigate>
};

export default PrivateRoute;