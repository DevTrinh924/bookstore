const db = require('./database');
// const { SanPham } = require('../models/admin/products');
// const upload = require('../utils/upload');
let products = []; // Lưu trữ danh sách sản phẩm

function fetchAll(limit = 10) {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM book LIMIT ?", [limit], (err, data) => {
            if (err) return reject(err);
            products = data; 
            resolve(data);
        });
    });
}
function getById(id) {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM book WHERE id_sbm = ?", [id], (err, data) => {
            if (err) return reject(err);
            resolve(data[0]); 
        });
    });
}
function insert(product) {
    return new Promise((resolve, reject) => {
        db.query("INSERT INTO book SET ?", product, (err, data) => {
            if (err) return reject(err);
            fetchAll().then((updatedData) => {
                resolve(updatedData);
            }).catch(reject);
        });
    });
}

function update(masp, product) {
    return new Promise((resolve, reject) => {
        db.query("UPDATE book SET ? WHERE masp = ?", [product, masp], (err, data) => {
            if (err) return reject(err);
            fetchAll().then((updatedData) => {
                resolve(updatedData);
            }).catch(reject);
        });
    });
}

function remove(masp) {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM book WHERE masp = ?", [masp], (err, data) => {
            if (err) return reject(err);
            fetchAll().then((updatedData) => {
                resolve(updatedData);
            }).catch(reject);
        });
    });
}

function getcategory(category_id) {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM book WHERE categori_id = ?", [category_id], (err, data) => {
            if (err) return reject(err);
            resolve(data);
        });
    });
}
function fetchByTitle(title) {
    return new Promise((resolve, reject) => {
        const query = "SELECT * FROM book WHERE title LIKE ?";
        db.query(query, [`%${title}%`], (err, data) => {
            if (err) return reject(err);
            resolve(data.length > 0 ? data : []); // Đảm bảo luôn trả về một mảng
        });
    });
}

module.exports = {
    fetchAll, insert, update, remove, getcategory, getById, fetchByTitle,
};
