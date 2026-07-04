const express = require('express');
const router = express.Router();
const productController = require('../controllers/users/productController');
const usercontrollers = require('../controllers/users/usercontrollers');

// Trang chính
router.get('/', productController.hienthitc);
router.get('/book', productController.hienThiTatCaSanPham);
router.get('/bookdetail/:id', productController.hienThiChiTietSach);
router.get('/introduce', productController.hienThiGioiThieu);
router.get('/contact', productController.hienThiLienHe);
router.get('/news', productController.hienThiTinTuc);

// Đăng ký và đăng nhập
router.get('/register', usercontrollers.hienThiDangKy);
router.post('/register', usercontrollers.dangKy);
router.get('/login', usercontrollers.hienThiDangNhap);
router.post('/login', usercontrollers.dangnhap);
router.get('/logout', usercontrollers.dangXuat);

// Tìm kiếm sách
router.get('/search', productController.timKiemSach);

module.exports = router;
