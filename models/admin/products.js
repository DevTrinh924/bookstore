const db = require('../database');
// let categoryModel = [];

// hien san pham 
    function fetchAll() {
        return new Promise((resolve, reject) => {
            db.query("SELECT * FROM book", (err, data) => {
                if (err) return reject(err);
                resolve(data);
            });
        });
    }
    // thêm san pham theo danh mục// Thêm sản phẩm mới vào database
    function addBook(categori_id, title, author, year, smalldescription, Imger, description) {
        return new Promise((resolve, reject) => {
            db.query(
                "INSERT INTO book (categori_id, title, author, year, smalldescription, Imger, description) VALUES (?, ?, ?, ?, ?, ?, ?)",
                [categori_id, title, author, year, smalldescription, Imger, description],
                (err, result) => {
                    if (err) return reject(err);
                    resolve(result.insertId);
                }
            );
        });
    }
    // xoa san pham
    function deleteBook(id) {
        return new Promise((resolve, reject) => {
            db.query("DELETE FROM book WHERE id_sbm = ?", [id], (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    }
    
    // hien san pham theo id
//   // Xóa danh mục
// function deleteCategory(id) {
//     return new Promise((resolve, reject) => {
//         db.query("DELETE FROM categories WHERE id = ?", [id], (err, result) => {
//             if (err) return reject(err);
//             resolve(result);
//         });
//     });
// }
// // Lấy danh mục theo ID
// function getCategoryById(id) {
//     return new Promise((resolve, reject) => {
//         db.query("SELECT * FROM categories WHERE id = ?", [id], (err, results) => {
//             if (err) return reject(err);
//             resolve(results.length > 0 ? results[0] : null); // Fix lỗi trả về null nếu không có kết quả
//         });
//     });
// }

// // Cập nhật danh mục
// function updateCategory(id, categoriName, description) {
//     return new Promise((resolve, reject) => {
//         db.query("UPDATE categories SET categoriName = ?,description = ? WHERE id = ?",
//             [categoriName, description, id],
//             (err, result) => {
//                 if (err) return reject(err);
//                 resolve(result);
//             }
//         );
//     });
// }

module.exports = {
    
    fetchAll,
    addBook,
    deleteBook,
    // addCategory,
    // deleteCategory,
    // updateCategory,
    // getCategoryById,
}


