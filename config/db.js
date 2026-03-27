const express = require('express');
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  //pool ផ្ទុក connection to database
  host: "localhost",
  user: "root",
  password: "Anita0909$",
  database: "ecommerce",
  // port : 3306 //default មិនបាច់ដាក់ទេ
});

module.exports = pool;