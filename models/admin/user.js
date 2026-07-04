const db = require('../database');
// Lấy tất cả tài khoản

function fetchAll() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM taikhoan", (err, data) => {
            if (err) return reject(err);
            resolve(data);
        });
    });
}

// Thêm tài khoản
module.exports = {
    fetchAll,
 
};
