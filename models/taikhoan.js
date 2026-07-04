const db = require('./database'); // Đảm bảo đường dẫn đúng đến file database.js

// Lấy tất cả tài khoản
// thêm tài khoản
function addUser(userName, matkhau, sodienthoai,gmail ) {
    return new Promise((resolve, reject) => {
        db.query("INSERT INTO taikhoan SET ?", { userName, matkhau, sodienthoai, gmail }, (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
}

// xóa tài khoản
// Tìm tài khoản theo tên đăng nhập
// Kiểm tra tài khoản đăng nhập
function getUserByUserName(userName) {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM taikhoan WHERE userName = ?";
        db.query(sql, [userName], (err, result) => {
            if (err) return reject(err);
            if (result.length === 0) return reject(new Error("Tài khoản không tồn tại!"));
            resolve(result[0]); 
        });
    });
}

// cập nhật tài khoản
function updateUser(id, userName, matkhau, sodienthoai, gmail) {
    return new Promise((resolve, reject) => {
        db.query("UPDATE taikhoan SET userName =?, matkhau =?, sodienthoai =?, gmail =? WHERE id =?", [userName, matkhau, sodienthoai, gmail, id], (err, result) => {
            if (err) return reject(err);
            if (result.affectedRows === 0) return reject(new Error('Tài khoản không tồn tại'));
            resolve(result);
        });
    });
}

// function getUserByUserName(userName) {
//     return new Promise((resolve, reject) => {
//         db.query("SELECT * FROM taikhoan WHERE userName = ?", [userName], (err, result) => {
//             if (err) return reject(err);
//             resolve(result.length > 0 ? result[0] : null);
//         });
//     });
// }

// lấy danh sách tài khoản
function user(userName) {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM taikhoan", [userName] , (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
}

// xóa tài khoản

function deleteUser(id) {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM taikhoan WHERE id =?", [id], (err, result) => {
            if (err) return reject(err);
            if (result.affectedRows === 0) return reject(new Error('Tài khoản không tồn tại'));
            resolve(result);
        });
    });
}

module.exports = {
    addUser,
    updateUser,
    user,
    deleteUser,
    getUserByUserName,
};





