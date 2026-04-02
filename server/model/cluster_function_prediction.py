#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Created on Tue Mar 26 11:38:35 2019

@author: Allison Walker
"""
#TODO: add error handling for reading of files
#TODO: warning for not finding any features
#TODO: handle not having rgi file

import argparse
import cluster_function_prediction_tools as tools
import os, sys
from Bio import SeqIO
import SSN_tools
import readFeatureFiles
import numpy as np
import readInputFiles
import joblib


#read arguments given by user
parser = argparse.ArgumentParser()
parser.add_argument('antismash_results',help='file containing the antismash results for the cluster in a genbank file')
parser.add_argument('--rgi_results',help='file containing the rgi results for the cluster')
parser.add_argument('--output', help='set directory to write predictions to, default write to current directory') 
parser.add_argument('--seed', help='random seed to use for training classifiers',type=int) 
parser.add_argument('--no_SSN', help="deprecated: use v1 for SSN features", nargs='?', default=True, const=True)
parser.add_argument('--blastp_path', help="path to blastp executable, only neeeded if using SSN, default is blastp")
parser.add_argument('--write_features', help='set directory to write features to, default do not write features') 
parser.add_argument('--antismash_version', help='version of antismash used to generate antismash input file, supported versions are 4, 5, 6, and 8, enter 0 for not using an rgi file, defualt 0') 
parser.add_argument('--rgi_version', help='version of rgi used to generate antismash input file, supported versions are 3 and 5, default 5') 
parser.add_argument('--webserver_output', help="output more basic machine readable format", nargs='?', default=False, const=True)
parser.add_argument('--on_webserver', help="change data dir path for webserver", nargs='?', default=False, const=True)
parser.add_argument('--database_version', help='version of database, default 1') 


#TODO: remove ssn and all related code

args = parser.parse_args()
if not args.on_webserver:
    data_path = os.path.dirname(sys.argv[0]) + "/"
else:
    data_path = "./"

if args.write_features == None:
    write_features = False
    feature_dir = ""
else:
    write_features = True
    write_feature_dir = args.write_features

if args.seed == None:
    seed = 0
else:
    seed = args.seed
    
if args.blastp_path == None:
    blastp_path = "blastp"
else:
    blastp_path = args.blastp_path

antismash_infilename = args.antismash_results
rgi_infilename = args.rgi_results
no_SSN = args.no_SSN

if args.output == None:
    out_directory = "./"
else:
    out_directory = args.output
 
if  args.rgi_version == None and rgi_infilename == None:
    rgi_version = 0
elif args.rgi_version == "5":
    rgi_version = 5
elif args.rgi_version == "3":
    rgi_version = 3    
else:
    print("ERROR: please enter a valid rgi version, program currently accepts output from versions 3 and 5")
    exit()

antismash_version = 5    
if args.antismash_version == "5":
    antismash_version = 5
elif args.antismash_version == "4":
    antismash_version = 4
elif args.antismash_version == "6":
    antismash_version = 6
elif args.antismash_version == "8":
    antismash_version = 8
elif args.antismash_version == None:
    antismash_version = 5
else:
    print("ERROR: please enter a valid antismash version, program currently accepts output from versions 4, 5, 6, and 8")
    exit()
    
database_version = 1
#TODO: add parsing for different database versions


    
#check validity of files and directories given by user
# if not tools.checkIfFileExists(antismash_infilename, "antismash"):
#     print("ERROR: antismash input file does not exist, please enter a valid file")
#     exit()
# if rgi_infilename is not None and rgi_version != 0 and tools.checkIfFileExists(rgi_infilename, "rgi"):
#     print("ERROR: antismash input file does not exist, please enter a valid file")
#     exit()
if not os.path.isdir(out_directory):
    print("ERROR: The given out directory does not exist, please enter a valid directory")
    exit()
if not os.access(out_directory, os.W_OK):
    print("ERROR: You do not have permission to write to the given output directory, please use a different directory")
    exit()    


#figure out appropriate model name
if antismash_version == 4 and rgi_version == 3 and database_version == 1:
    model_name = "antismash4rgi3"
elif antismash_version == 4 and rgi_version == 5 and database_version == 1:
    model_name = "antismash4rgi5"
elif antismash_version == 4 and rgi_version == 0 and database_version == 1:
    model_name = "antismash4"
elif antismash_version == 5 and rgi_version == 3 and database_version == 1:
    model_name = "antismash5rgi3"
elif antismash_version == 5 and rgi_version == 5 and database_version == 1:
    model_name = "antismash5rgi5"
elif antismash_version == 5 and rgi_version == 0 and database_version == 1:
    model_name = "antismash5"
elif antismash_version == 6 and rgi_version == 3 and database_version == 1:
    model_name = "antismash6rgi3"
elif antismash_version == 6 and rgi_version == 5 and database_version == 1:
    model_name = "antismash6rgi5"
elif antismash_version == 6 and rgi_version == 0 and database_version == 1:
    model_name = "antismash6"
elif antismash_version == 8 and rgi_version == 0 and database_version == 1:
    model_name = "antismash8"
elif antismash_version == 8 and rgi_version == 3 and database_version == 1:
    model_name = "antismash8rgi3"
elif antismash_version == 8 and rgi_version == 5 and database_version == 1:
    model_name = "antismash8rgi5"
else:
    #TODO: throw error
    print("ERROR: options not compatible with this version")
    exit()
try:
    feature_dir = data_path + "feature_matrices/" + model_name  + "/features/"   
    feature_type_list = readFeatureFiles.getFeatureFilesList(feature_dir)
    feature_type_list_lower = [f.lower() for f in feature_type_list]
    feature_type_list_sort_ind = [i[0] for i in sorted(enumerate(feature_type_list_lower), key=lambda x:x[1])]
    feature_type_list_sorted = []
    for i in feature_type_list_sort_ind:
        feature_type_list_sorted.append(feature_type_list[i])
    feature_type_list = feature_type_list_sorted
    training_features = readFeatureFiles.readFeatures(feature_dir, feature_type_list)
    feature_list = readFeatureFiles.readFeatureNames(feature_dir, feature_type_list)
    feature_list_by_type = readFeatureFiles.readFeaturesByType(feature_dir, feature_type_list)
except Exception as e:
    print("ERROR: did not find file containing training data, please keep script located in directory downloaded from github")
    print("Details:", str(e))
    exit()


#read the list of features
#TODO: automate this?

#read the antismash input file

try:
    with open(antismash_infilename, "r", encoding="utf-8", newline=None) as handle:
        record = SeqIO.read(handle, "genbank")
except Exception as e:
    print("ERROR: error reading antismash output file")
    print("Exception type:", type(e).__name__)
    print("Exception message:", str(e))
    exit()
as_features = record.features
rgi_infile = None
if rgi_infilename is not None and rgi_version != 0:
    try:
        rgi_infile = open(rgi_infilename, 'r')
    except:
        print("ERROR: error reading rgi output file")
        exit() 



cluster_name = antismash_infilename

if "/" in cluster_name:
    cluster_name = cluster_name[cluster_name.rfind("/")+1:len(cluster_name)]
cluster_name = cluster_name[0:cluster_name.find(".gbk")] 
if not no_SSN:   
    print("ERROR: SSNs no longer supported in this version, please use version 1 for SSNs features")
    exit()
else:
    #TODO: need to fix this for antismash6
    test_features = readInputFiles.readInputFiles(as_features, antismash_version, rgi_infile, rgi_version, training_features, feature_type_list, feature_list_by_type, data_path+ "feature_matrices/"+model_name)


#TODO: fix this for webserver
if write_features:
    test_features_out =open(write_feature_dir + "/" + antismash_infilename[antismash_infilename.rfind("/"):antismash_infilename.rfind(".")]+".csv",'w')
    for f in test_features[0]:
        test_features_out.write(str(f)+",")
    test_features_out.close()



#Load appropriate pretrained model
# Define available activity types for each model (excluding ionophore and siderophore)
model_activities = {
    "antismash4": ["antibacterial", "antieuk", "antifungal", "antitumor", "antigramneg", "antigrampos"],
    "antismash4rgi3": ["antibacterial", "antieuk", "antifungal", "antitumor", "antigramneg", "antigrampos"],
    "antismash4rgi5": ["antibacterial", "antieuk", "antifungal", "antitumor", "antigramneg", "antigrampos"],
    "antismash5": ["antibacterial", "antieuk", "antifungal", "antitumor", "antigramneg", "antigrampos"],
    "antismash5rgi3": ["antibacterial", "antieuk", "antifungal", "antitumor", "antigramneg", "antigrampos"],
    "antismash5rgi5": ["antibacterial", "antieuk", "antifungal", "antitumor", "antigramneg", "antigrampos"],
    "antismash6": ["antibacterial", "antieuk", "antifungal", "antitumor", "antigramneg", "antigrampos"],
    "antismash6rgi3": ["antibacterial", "antieuk", "antifungal", "antitumor", "antigramneg", "antigrampos"],
    "antismash6rgi5": ["antibacterial", "antieuk", "antifungal", "antitumor", "antigramneg", "antigrampos"],
    "antismash8": ["antibacterial", "antieuk", "antifungal", "antigramneg", "antigrampos", "antitumor"],
    "antismash8rgi3": ["antibacterial", "antieuk", "antifungal", "antigramneg", "antigrampos", "antitumor"],
    "antismash8rgi5": ["antibacterial", "antieuk", "antifungal", "antigramneg", "antigrampos", "antitumor"],
}

# Get the list of activities for this model
if model_name not in model_activities:
    print("ERROR: no activity definitions found for model:", model_name)
    exit()

activities = model_activities[model_name]

# Map activity keys to model filenames (needed for antitumor -> cytotoxic_antitumor)
activity_filename_map = {
    "antitumor": "cytotoxic_antitumor",
    "antibacterial": "antibacterial",
    "antieuk": "antieuk",
    "antifungal": "antifungal",
    "antigramneg": "antigramneg",
    "antigrampos": "antigrampos"
}

try:
    # Load models dynamically for available activities
    predictions = {}
    
    for activity in activities:
        model_filename = activity_filename_map.get(activity, activity)
        print("loading pretrained model: " + data_path+"trained_models/" + model_name + "_" + model_filename + ".sav")
        try:
            svm_model, tree_model, log_model = joblib.load(data_path+"trained_models/" + model_name + "_" + model_filename + ".sav")
            svm_prob = svm_model.predict_proba(test_features)
            tree_prob = tree_model.predict_proba(test_features)
            log_prob = log_model.predict_proba(test_features)
            predictions[activity] = {
                'svm': svm_prob,
                'tree': tree_prob,
                'log': log_prob
            }
        except FileNotFoundError:
            print("WARNING: could not find model for activity:", activity, "- skipping")
            continue
except Exception as e:
   print("ERROR loading model:", e)
   print("ERROR: could not find pretrained model, make sure all data files are in correct location")
   exit()

#TODO: make more machine readable for webserver
#print the results

if not args.webserver_output:
    # Print results for all loaded activities
    for activity in activities:
        if activity in predictions:
            svm_prob = predictions[activity]['svm']
            tree_prob = predictions[activity]['tree']
            log_prob = predictions[activity]['log']
            
            # Format activity name for display
            display_name = activity.replace("_", " ")
            print("probabilities of " + display_name + " activity:")
            print("tree classifier: " + str(tree_prob[0,1])  + " logistic regression classifier: " + str(log_prob[0,1]) + " svm classifier: " + str(svm_prob[0,1]))
                      
    #write output
    try:
        if out_directory == "":
            outfile = open(cluster_name + ".txt",'w')
        else:
            outfile = open(out_directory + "/" +cluster_name + ".txt",'w')
    except:
        print("couldn't open output file, please provide an output directory that can be written to")
        exit()

    for activity in activities:
        if activity in predictions:
            svm_prob = predictions[activity]['svm']
            tree_prob = predictions[activity]['tree']
            log_prob = predictions[activity]['log']
            display_name = activity.replace("_", " ")
            tools.writeProbabilitiesToFile(outfile, display_name, tree_prob, log_prob, svm_prob)
    
    outfile.close()
else:
    #will have format Success: \n
    print("Success:")
    for activity in activities:
        if activity in predictions:
            svm_prob = predictions[activity]['svm']
            tree_prob = predictions[activity]['tree']
            log_prob = predictions[activity]['log']
            print(activity + ":" + str(tree_prob[0,1])  + "," + str(log_prob[0,1]) + "," + str(svm_prob[0,1]))
   

sys.stdout.flush()
