const rateController = require('../../models/admin/rate');
rateController.fetchAll();
//hiển thị tất các bình  luận
    async function binhluan(req, res) {
        try {
            const binhluan = await rateController.fetchAll();
            res.json(binhluan);
        } catch (error) {
            res.status(500).send('L��i khi lấy dữ liệu');
        }
    }
  
    //xóa bình luận
    async function xoaBinhLuan(req, res) {
        try {
            const binhluanId = req.params.id;
            const deletedBinhLuan = await rateController.deleteRate(binhluanId);
            res.json(deletedBinhLuan);
        } catch (error) {
            res.status(500).send('L��i khi xóa bình luận');
        }
    }

    module.exports = {
        binhluan,
        xoaBinhLuan,
    };

