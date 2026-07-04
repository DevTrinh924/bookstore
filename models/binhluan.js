// controllers/reviewController.js
const db = require('../database');

// Lấy danh sách đánh giá
    function fetchAll() {
        return new Promise((resolve, reject) => {
            db.query("SELECT * FROM reviews", (err, data) => {
                if (err) return reject(err);
                resolve(data);
            });
        });
    }
    
    // Thêm đánh giá
    function add(idUser, idProduct, rating, content, createdAt) {
        return new Promise((resolve, reject) => {
            db.query("INSERT INTO reviews (idUser, idProduct, rating, content, createdAt) VALUES (?, ?, ?, ?, ?)",
                [idUser, idProduct, rating, content, createdAt],
                (err, result) => {
                    if (err) return reject(err);
                    resolve(result.insertId);
                });
        });
    }
    
    // Xóa đánh giá
    function remove(id) {
        return new Promise((resolve, reject) => {
            db.query("DELETE FROM reviews WHERE id = ?", [id], (err, result) => {
                if (err) return reject(err);
                resolve(result.affectedRows);
            });
        });
    }
    
    // Cập nhật đánh giá
    function update(id, idUser, idProduct, rating, content, createdAt) {
        return new Promise((resolve, reject) => {
            db.query("UPDATE reviews SET idUser = ?, idProduct = ?, rating = ?, content = ?, createdAt = ? WHERE id = ?",
                [idUser, idProduct, rating, content, createdAt, id],
                (err, result) => {
                    if (err) return reject(err);
                    resolve(result.affectedRows);
                });
        });
    }
    //xoa
    
    module.exports = {
        fetchAll,
        add,
        remove,
        update
    };

// models/review.js
