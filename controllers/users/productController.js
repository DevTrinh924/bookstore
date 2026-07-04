const Product = require('../../models/product');
// Khởi tạo dữ liệu tất cả sản phẩm lần đầu
Product.fetchAll();
// // Các xử lý của từng chức năng
function hienthitc(req, res) {
    Product.fetchAll(10).then((book) => {
        res.render('home', { data: book});
    }).catch((err) => {
        res.status(500).send("Lỗi khi lấy dữ liệu");
    });
}


// hiên thi tất cả sản phẩm
function hienThiTatCaSanPham(req, res) {
    Product.fetchAll().then((book) => {
        res.render('book', { data: book });
    }).catch((err) => {
        res.status(500).send("Lỗi khi lấy dữ liệu sản phẩm");
    });
}


// Hiển thị chi tiết sách
function hienThiChiTietSach(req, res) {
    const bookId = req.params.id;

    Product.getById(bookId).then((book) => {
        if (!book) {
            return res.status(404).send("Không tìm thấy sách!");
        }
        res.render('bookdetail', { book });
    }).catch((err) => {
        res.status(500).send("Lỗi khi lấy dữ liệu sách");
    });
}

function hienThiGioiThieu(req, res){
    res.render('introduce');
}

function hienThiLienHe(req, res){
    res.render('contact');
}

function hienThiTinTuc(req, res){
    res.render('news');
}

function timKiemSach(req, res) {
    const keyword = req.query.keyword || ''; // Nếu không có từ khóa, dùng chuỗi rỗng
    Product.fetchByTitle(keyword)
        .then((books) => {  
            res.render("book", { data: books || [] });
        })
        .catch((err) => {
            console.error("Lỗi khi tìm kiếm sách:", err);
            res.status(500).send("Lỗi khi tìm kiếm sách");
        });
}

module.exports = {
    hienthitc,
    hienThiTatCaSanPham,
    hienThiChiTietSach,
    hienThiGioiThieu,
    hienThiLienHe,
    hienThiTinTuc,
    timKiemSach,
  
};

