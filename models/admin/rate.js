const db = require('../database');
let danhsachbinhluan = [];

// Lấy tất cả các bình luận
    function fetchAll() {
        return new Promise((resolve, reject) => {
            db.query("SELECT * FROM comment", (err, data) => {
                if (err) return reject(err);
                danhsachbinhluan = data;
                resolve(data);
            });
        });
    }
    
    // Thêm mới một bình luận
    function add(masp, idUser, noidung, ngaydang) {
        return new Promise((resolve, reject) => {
            db.query("INSERT INTO comment (masp, idUser, noidung, ngaydang) VALUES (?,?,?,?)", [masp, idUser, noidung, ngaydang], (err, data) => {
                if (err) return reject(err);
                fetchAll().then((updatedData) => {
                    danhsachbinhluan = updatedData;
                    resolve(updatedData);
                }).catch(reject);
            });
        });
    }
    
    // Sửa thông tin của một bình luận
    function update(idBinhLuan, masp, idUser, noidung, ngaydang) {
        return new Promise((resolve, reject) => {
            db.query("UPDATE comment SET masp =?, idUser =?, noidung =?, ngaydang =? WHERE idBinhLuan =?", [masp, idUser, noidung, ngaydang, idBinhLuan], (err, data) => {
                if (err) return reject(err);
                fetchAll().then((updatedData) => {
                    danhsachbinhluan = updatedData;
                    resolve(updatedData);
                }).catch(reject);
            });
        });
    }
    
    // Xóa một bình luận
    function remove(idBinhLuan) {
        return new Promise((resolve, reject) => {
            db.query("DELETE FROM comment WHERE idBinhLuan =?", [idBinhLuan], (err, data) => {
                if (err) return reject(err);
                if (data.affectedRows === 0) return reject(new Error('Bình luận không tồn tại'));
                fetchAll().then((updatedData) => {
                    danhsachbinhluan = updatedData;
                    resolve(updatedData);
                }).catch(reject);
            });
        });
    }
    
    module.exports = {
        fetchAll,
        add,
        update,
        remove,
    };



