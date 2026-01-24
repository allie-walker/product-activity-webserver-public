import React from "react";

const About = () => {
  return (
    <div className="flex flex-col w-[70%] lg:w-[85%] bg-white rounded-tr-xl rounded-br-xl overflow-hidden">
      <h1 className="inline-block p-5 text-center text-3xl ml-0 mt-0 mr-4 mb-4 text-slate-800 font-bold cursor-pointer">
        About
      </h1>
      <div className="px-8 py-6 text-gray-700 text-lg leading-relaxed max-w-2xl">
        <p>
          Welcome to the Walker Lab Natural Product BGC Activity Prediction Server. 
          This tool leverages machine learning to predict the bioactivity of natural product 
          biosynthetic gene clusters (BGCs) from genomic data.
        </p>
        <p className="mt-4">
          To get started, use the <span className="font-semibold">Upload</span> tab to submit your antiSMASH 
          results and optionally RGI annotations for quick, accurate predictions. View all your 
          previous predictions anytime in the <span className="font-semibold">Results</span> tab.
        </p>
      </div>
    </div>
  );
};

export default About;
