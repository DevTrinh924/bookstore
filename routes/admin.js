const categoryController = require("../controllers/admin/categoryController");
const bookController = require("../controllers/admin/bookController");
const usercontrollers = require("../controllers/admin/useradminController");

const express = require("express");
const multer = require("multer");

const router = express.Router();
// Cấu hình Multer
// Cấu hình lưu trữ ảnh
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./public/images"); // Thư mục lưu ảnh-
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    },
});
const upload = multer({ storage: storage });

// TRANG CHỦ 
router.get("/admin", bookController.index); 
// Hiển thị danh sách danh mục
router.get("/category/list", categoryController.hienthidanhmuc); 
// Hiển thị danh sách danh mục
router.get("/category/list", categoryController.hienthidanhmuc);
router.get("/category/add", categoryController.them_moi_danh_muc);
router.post("/category/add", categoryController.them_moidm);
router.post('/category/delete/:id', categoryController.xoa_danh_muc);
router.get("/category/edit_dm/:id", categoryController.sua_danh_muc); // Lấy danh mục
router.post("/category/edit_dm/:id", categoryController.updete_danh_muc);

// Hiển thị danh sách sách
router.get("/books/list_sp", bookController.hienthisanpham);
//xoá

router.post('/books/delete/:id', bookController.xoa_sach);

// Thêm mới sách
// Hiển thị form thêm sản phẩm
router.get("/books/add_sp", bookController.themmoisanpham);
router.post("/books/add_sp", upload.single("Imger"), bookController.them_moids);

// danh sách tái khoản

router.get("/users/list_taikhoan", usercontrollers.danhsachtaikhoan);







module.exports = router;