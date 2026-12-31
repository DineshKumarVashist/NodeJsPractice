Question: how can we connect to mysql database using node js and express

we can use mysql2 node package to connect to my sql database

Step 1:- npm i mysql2

Step 2:- now import the package 

import mysql from 'mysql2'

Step 3:- now connect with the db (my sql or any other rdbms) using following command.

const db = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "",
    database : "sample"
})