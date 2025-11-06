const mysql = require('mysql'); 


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'server_side_db'
});


db.connect(err => { 
    if (err) {
        console.log('Database not connected', err.message);
    } else {
        console.log('Database connected successfully!');
    }
});
