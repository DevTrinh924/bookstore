const mysql = require('mysql');
// Kết nối mysql
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'bookstore',
    insecureAuth: true,
});
db.connect((error) => {
    if(error) console.log(error);
    console.log("Kết nối db thành công!");
});
module.exports = db;