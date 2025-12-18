import React from 'react';
import Banner from '../../components/Banner/Banner';
import Lawyers from '../Lawyers/Lawyers';
import { useLoaderData } from 'react-router';
import LawServices from '../../components/LawServices/LawServices';

const Home = () => {
    const data = useLoaderData();
    // console.log(data);
    return (
        <div>
            <Banner></Banner>
            <Lawyers data={data}></Lawyers>
            <LawServices></LawServices>
        </div>
    );
};

export default Home;