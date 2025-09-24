import React from "react";


export const Home = ({ digitSix, digitFive, digitFour, digitThree, digitTwo, digitOne }) => {

    return (
        
           
                <div className="rounded-3 position-absolute top-50 start-50 translate-middle d-flex justify-content-center py-3 px-3 backgroundclock">
                    <div className="digitSix text-white  border border-primary rounded px-3 mx-2 bgnumber">{digitSix % 10}</div>
                    <div className="digitFive text-white  border border-primary rounded px-3 mx-2 bgnumber">{digitFive % 10}</div>
                    <div className="digitFour text-white  border border-primary rounded px-3 mx-2 bgnumber">{digitFour % 10}</div>
                    <div className="digitTree text-white  border border-primary rounded px-3 mx-2 bgnumber">{digitThree % 10}</div>
                    <div className="digitTwo text-white  border border-primary rounded px-3 mx-2 bgnumber">{digitTwo % 10}</div>
                    <div className="digitOne text-white  border border-primary rounded px-3 mx-2 bgnumber">{digitOne % 10}</div>
                </div>
    );
}