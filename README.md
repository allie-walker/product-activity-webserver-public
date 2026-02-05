Welcome to the repo for Walker Lab natural product prediction development server.

Current Features
    Upload Page:
        - Upload and submit predictions. 
        - Depending on log-in status, can either make predictions public or private
        - Preliminary data shown in session info
    Results Page:
        - Dropdown viewer allows browsing through all predictions assocaited with your  account + public predictions
        - Download raw results as csv
    Profile/Login
        - Log in if Logged Out
        - Sign out and change password 

Running the Application
    cd client --> npm i --> npm start
    cd server --> npm i --> npm start

Setting up Mongo
    Create a test cluster in mongo, in .env set MONGO_URI to corresponding URL

Setting up Python Env for Script
    Make venv in server folder (must use python 3.11 to match with all requirements)
    Activate environment, install model/requirements.txt
    in .env set PYTHON_PATH to corresponding path to python

Future Features
    Currently only supports Antismash 5 + RGI 5 prediction
    Send link to predictions to email

