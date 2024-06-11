<!-- @format -->

# Brainwrite

Research based brainstorming platform

(On VSCode: )

In Backend folder, there is a .env file:
It should contain:

DB_PASSWORD=<>
DB_USERNAME=<>
DB_CLUSTER=<>
DB_NAME=<>
These variables are all secret, and need to be entered manually - Will not go onto github.

In frontend folder, there is also a .env file:
REACT_APP_NODE_ENV=development
REACT_APP_LOCAL_BASE_URL=http://localhost:4000
REACT_APP_SERVER_BASE_URL=https://localhost:4000

I am going to leave these in the readme since they give nothing away. May change later.

terminal -> new terminal
In terminal, you should be on the project root
cd Backend
npm start
Should see "Running on port 4000"

Click plus icon to right of terminal, you should now see multiple tabs. In the new tab:

cd frontend
npm start
Should either open the website, or give you a link (Ex. "Localhost:80") that you can paste into chrome
