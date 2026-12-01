import React from "react";
import { Header } from "../header";
import { Footer } from "../footet";
import { Featurearray } from "../featureproductsarray/featureproducts";
import { Toaster } from "react-hot-toast";
import { Helmet } from "react-helmet-async";


function Find(){
    return(
        <>
        <Helmet>
              <title>Find PGs in Jaipur</title>
        </Helmet>
        <Toaster  containerStyle={{ zIndex: 20000 }}/>
        <Header/>
        <Featurearray/>
        <Footer/>
        
        </>
    )
}

export{Find}