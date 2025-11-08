import React from 'react';
import Banner from '../Banner/Banner';
import RecentProducts from '../RecentProducts/RecentProducts';
import Footer from '../Footer/Footer';

const recentPromise = fetch('http://localhost:5000/recentProducts')
.then(res => res.json())

const Home = () => {
    return (
        <div>
           <Banner></Banner>

           <div>
           
            <RecentProducts recentPromise={recentPromise}></RecentProducts>
           </div>
           
        </div>
    );
};

export default Home;