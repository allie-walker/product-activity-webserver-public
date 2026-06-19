import React from "react";

const About = () => {
  return (
    <div className="flex flex-col w-[70%] lg:w-[85%] bg-white rounded-tr-xl rounded-br-xl overflow-hidden items-center justify-center">
      <div className="pt-8 pb-2 text-center">
        <h1 className="text-4xl xl:text-5xl font-bold cursor-pointer inline-block">
          <span className="text-black">Natural Product</span>
          <span className="text-lg xl:text-xl ml-2 text-gray-600">
            Activity Prediction
          </span>
        </h1>
      </div>
      <div className="px-8 py-8 text-gray-700 text-lg leading-relaxed max-w-2xl text-center">
        <p>
          Welcome to the Walker Lab Natural Product BGC Activity Prediction Server. 
          This tool leverages machine learning to predict the bioactivity of natural products 
          from the sequence of their  biosynthetic gene clusters (BGCs) from genomic data. 
        </p>
        <p className="mt-4">
          To get started, use the <span className="font-semibold">Upload</span> tab to submit your antiSMASH 
          results and optionally RGI annotations. AntiSMASH input files must have PFAM domain annotations. View all  
          previous predictions anytime in the <span className="font-semibold">Results</span> tab. Log In to save your results privately 
          or share them with the community.
        </p>
        <p className="mt-4">
          Learn more about the model in our <a href="https://pubs.acs.org/doi/full/10.1021/acs.jcim.0c01304" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">peer-reviewed publication</a>.
        </p>
      </div>
    </div>
  );
};

export default About;
