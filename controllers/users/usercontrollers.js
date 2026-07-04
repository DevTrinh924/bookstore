const userModel = require('../../models/taikhoan')


function hienThiDangKy(req, res) {
    res.render('register'); 
}

async function dangKy(req, res) {
    try {
        const { userName, matkhau, sodienthoai, gmail } = req.body;

        // Kiểm tra dữ liệu đầu vào
        if (!userName || !matkhau || !sodienthoai || !gmail) {
            return res.status(400).send("Vui lòng nhập đầy đủ thông tin.");
        }
        // Chèn user vào database (chạy bất đồng bộ)
        await userModel.addUser(userName, matkhau, sodienthoai, gmail);
        res.redirect('/login');
    } catch (err) {
        res.status(500).send("Lỗi đăng ký: " + err.message);
    }
}


function hienThiDangNhap(req, res) {
    res.render('login');
}
function hienThiDangNhap(req, res) {
    res.render('login');
}

async function dangnhap(req, res) {
    try {
        const { userName, matkhau } = req.body;
        // Kiểm tra dữ liệu đầu vào
        if (!userName ||!matkhau) {
            return res.status(400).send("Vui lòng nhập đầy đ�� tài khoản và mật khẩu.");
        }
        // Kiểm tra tài khoản đã tồn tại hay chưa
        const user = await userModel.getUserByUserName(userName);
        if (!user) {
            return res.status(401).send("Tài khoản không tồn tại.");
        }
        // Kiểm tra mật khẩu đúng hay chưa
        if (user.matkhau!== matkhau) {
            return res.status(401).send("Mật khẩu không đúng.");
        }
        // Nếu đúng, đăng nhập thành công và chuyển hướng đến trang chủ
        req.session.userId = user.id;
        req.session.userName = user.userName;
        console.log("Đăng nhập thành công:", req.session);
        res.redirect('/');
    } catch (err) {
        res.status(500).send("L��i đăng nhập: " + err.message);
    }
}
function dangXuat(req, res) {
    req.session.destroy(() => {
        res.redirect('/');
    });
}


module.exports = {
    dangKy,
    hienThiDangKy,
    hienThiDangNhap,
    dangnhap,
    dangXuat,
};
