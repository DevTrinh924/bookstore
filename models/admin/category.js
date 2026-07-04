const db = require('../database');
// let categoryModel = [];

// hien danh mục
    function fetchAll() {
        return new Promise((resolve, reject) => {
            db.query("SELECT * FROM categories", (err, data) => {
                if (err) return reject(err);
                resolve(data);
            });
        });
    }

    function addCategory(categoriName, description) {
        return new Promise((resolve, reject) => {
            db.query("INSERT INTO categories SET ?", { categoriName, description }, (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    }
    
  // Xóa danh mục
function deleteCategory(id) {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM categories WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
}
// Lấy danh mục theo ID
function getCategoryById(id) {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM categories WHERE id = ?", [id], (err, results) => {
            if (err) return reject(err);
            resolve(results.length > 0 ? results[0] : null); // Fix lỗi trả về null nếu không có kết quả
        });
    });
}
 

// Cập nhật danh mục
function updateCategory(id, categoriName, description) {
    return new Promise((resolve, reject) => {
        db.query("UPDATE categories SET categoriName = ?,description = ? WHERE id = ?",
            [categoriName, description, id],
            (err, result) => {
                if (err) return reject(err);
                resolve(result);
            }
        );
    });
}
// Hàm lấy tất cả danh mục
function getAllCategories() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM categories", (err, data) => {
            if (err) return reject(err);
            resolve(data);
        });
    });
}

module.exports = {
    fetchAll,
    addCategory,
    deleteCategory,
    updateCategory,
    getCategoryById,
    getAllCategories,
}


