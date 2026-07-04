const useradminController = require('../../models/admin/user');
useradminController.fetchAll();

// hiên thi tất cả tài khoản 

    function danhsachtaikhoan(req, res) {
        useradminController.fetchAll().then((user) => {
            res.render('admin/users/list_user', { data: user });
        }).catch((err) => {
            res.status(500).send("L��i khi lấy dữ liệu tài khoản");
        });
    }
    

    module.exports = {
        danhsachtaikhoan,

    };
    