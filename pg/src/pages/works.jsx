import React from "react";
import { Header } from "../header";
import { Footer } from "../footet";
import { Howworks } from "./howworks";
import { Toaster } from "react-hot-toast";
import { Helmet } from "react-helmet-async";



function Work(){
    return(
        <>
        <Helmet>
            <title>About JaipurStays</title>
        </Helmet>
        <Toaster  containerStyle={{ zIndex: 20000 }}/>
        <Header/>
        <Howworks/>
        <Footer/>
        </>
    )
}

export{Work}