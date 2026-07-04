const categoryModel = require('../../models/admin/category');
categoryModel.fetchAll();

// hien danh mục
function hienthidanhmuc(req, res) {
    categoryModel.fetchAll().then((category) => {
        res.render('admin/category/list_dm', { data:category });
    }).catch((err) => {
        res.status(500).send("L��i khi lấy dữ liệu");
    });
}
// them danh mục
function them_moi_danh_muc(req, res) {
    res.render('admin/category/add_dm');
}
function them_moidm(req, res) {
    const { categoriName, description } = req.body;
    categoryModel.addCategory(categoriName, description)
        .then(() => {
            res.redirect('/category/list');
        })
        .catch((err) => {
            console.error("Lỗi khi thêm danh mục:", err);
            res.status(500).send("Lỗi khi thêm danh mục");
        });
}
// xoa danh mục

function xoa_danh_muc(req, res) {
    const { id } = req.params; // Đổi từ req.body sang req.params

    categoryModel.deleteCategory(id)
       .then(() => {
            res.redirect('/category/list');
        })
       .catch((err) => {
            console.error("Lỗi khi xóa danh mục:", err);
            res.status(500).send("Lỗi khi xóa danh mục");
        });

}

// sua danh mục
// Hiển thị form sửa danh mục
function sua_danh_muc(req, res) {
    const { id } = req.params;
    
    categoryModel.getCategoryById(id)
        .then((category) => {
            if (!category) {
                return res.render("admin/category/updete", { category: null, error: "Danh mục không tồn tại!" });
            }
            res.render("admin/category/updete", { category, error: null });
        })
        .catch((err) => {
            console.error("Lỗi khi lấy danh mục:", err);
            res.render("admin/category/updete", { category: null, error: "Lỗi khi lấy danh mục!" });
        });
}

// Xử lý cập nhật danh mục
function updete_danh_muc(req, res) {
    const { id } = req.params;
    const { categoriName, description } = req.body;

    categoryModel.updateCategory(id, categoriName, description)
        .then(() => {
            res.redirect("/category/list");
        })
        .catch((err) => {
            console.error("Lỗi khi cập nhật danh mục:", err);
            res.render("admin/category/updete", { category: null, error: "Lỗi khi cập nhật danh mục!" });
        });
}


module.exports = {
    xoa_danh_muc,
    sua_danh_muc,
    updete_danh_muc,
    hienthidanhmuc,
    them_moi_danh_muc,
    them_moidm,
};