const ProductModel = require("../../models/admin/products");
const CategoryModel = require("../../models/admin/category");
ProductModel.fetchAll();

// hien danh mục
function hienthisanpham(req, res) {
  ProductModel.fetchAll()

    .then((booksp) => {
      res.render("admin/books/list_sp", { data: booksp });
    })
    .catch((err) => {
      res.status(500).send("L��i khi lấy dữ liệu");
    });
}
// Hiển thị form thêm sản phẩm
function themmoisanpham(req, res) {
  CategoryModel.getAllCategories()
    .then((categories) => {
      console.log("Danh mục lấy được:", categories); // Debug xem có dữ liệu không
      res.render("admin/books/add_sp", { categories });
    })
    .catch((err) => {
      console.error("Lỗi lấy danh mục:", err);
      res.status(500).send("Lỗi khi lấy danh mục: " + err.message);
    });
}

// Xử lý thêm sản phẩm vào database
function them_moids(req, res) {
  const { title, author, year, smalldescription, description, categori_id } =
    req.body;
  const Imger = req.file ? req.file.filename : "default.jpg"; // Nếu không có file ảnh, đặt ảnh mặc định

  console.log("File upload:", req.file); // Kiểm tra file ảnh
  console.log("Dữ liệu nhận được:", {
    categori_id,
    title,
    author,
    year,
    smalldescription,
    Imger,
    description,
  });

  ProductModel.addBook(
    categori_id,
    title,
    author,
    year,
    smalldescription,
    Imger,
    description
  )
    .then(() => res.redirect("/books/list_sp"))
    .catch((err) => {
      console.error("Lỗi khi thêm sản phẩm:", err);
      res.status(500).send("Lỗi khi thêm sản phẩm: " + err.message);
    });
}

//deleteBook
function xoa_sach(req, res) {
  const { id } = req.params;

  if (!id) {
    return res.status(400).send("Lỗi: ID không hợp lệ!");
  }

  ProductModel.deleteBook(id)
    .then(() => res.redirect("/books/list_sp"))
    .catch((err) => {
      console.error("Lỗi khi xóa sách:", err);
      res.status(500).send("Lỗi khi xóa sách: " + err.message);
    });
}

function index(req, res) {
  res.render("admin/dashboard");
}
module.exports = {
  them_moids,
  themmoisanpham,
  hienthisanpham,
  xoa_sach,
  index,
};
