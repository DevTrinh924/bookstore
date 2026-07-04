// GỌI CONTROLLER
// const productController = require('./controllers/categoryController');
// Cấu hình server
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const bcrypt = require('bcryptjs');
const session = require('express-session');
const methodOverride = require("method-override");
const multer = require('multer');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./public/images"); // Thư mục lưu ảnh-
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    },
});
const upload = multer({ storage: storage });
app.use(session({
    secret: 'your-secret-key',  // Thay bằng chuỗi bí mật bất kỳ
    resave: false,  // Không lưu session nếu không thay đổi
    saveUninitialized: true,  // Lưu session ngay cả khi chưa khởi tạo dữ liệu
    cookie: { secure: false } // Đặt `true` nếu chạy HTTPS
}));
app.set("view engine", "ejs");
app.set("views", "./views");
app.use(methodOverride("_method"));
app.use(express.static("public"));
//cấu hình cho phép client truy cập
app.listen(1000, (req, res) => {
    console.log('Node Server chạy với port 3000!');
});
app.use(bodyParser.urlencoded({ extended: true }));

// Truyền thông tin user vào giao diện
app.use((req, res, next) => {
    res.locals.userName = req.session.userName || "";
    next();
});

//routor user
const userRouter = require("./routes/user");
app.use("/", userRouter);
const useradmin = require("./routes/admin");

app.use("/", useradmin);

//routor admin
app.use(express.urlencoded({ extended: true })); // Hỗ trợ form data
app.use(express.json())