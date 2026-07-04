-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th3 28, 2026 lúc 03:32 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `bookstore`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `book`
--

CREATE TABLE `book` (
  `id_sbm` int(11) NOT NULL,
  `category_id` int(11) DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `author` varchar(255) NOT NULL,
  `year` int(11) DEFAULT NULL,
  `smallDescription` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `book`
--

INSERT INTO `book` (`id_sbm`, `category_id`, `title`, `author`, `year`, `smallDescription`, `image`, `description`, `created_at`) VALUES
(1, 1, 'Nhà Giả Kim', 'Paulo Coelho', 1988, 'Câu chuyện về hành trình tìm kiếm vận mệnh', 'nha-gia-kim.jpg', 'Mô tả chi tiết về cuốn sách Nhà Giả Kim - Một câu chuyện về giấc mơ và sự theo đuổi đam mê.', '2025-09-30 12:52:33'),
(2, 2, 'Vũ Trụ Trong Vỏ Hạt Dẻ', 'Stephen Hawking', 2001, 'Khám phá vũ trụ qua góc nhìn vật lý', 'vu-tru-trong-vo-hat-de.jpg', 'Mô tả chi tiết về cuốn sách Vũ Trụ Trong Vỏ Hạt Dẻ - Stephen Hawking giải thích những bí ẩn của vũ trụ.', '2025-09-30 12:52:33'),
(3, 3, 'Lịch Sử Việt Nam', 'Trần Trọng Kim', 1920, 'Lịch sử Việt Nam từ thời kỳ đầu', 'lich-su-viet-nam.jpg', 'Mô tả chi tiết về cuốn sách Lịch Sử Việt Nam - Một công trình nghiên cứu lịch sử giá trị.', '2025-09-30 12:52:33'),
(4, 4, 'Cha Giàu Cha Nghèo', 'Robert Kiyosaki', 1997, 'Bài học về tài chính cá nhân', 'cha-giau-cha-ngheo.jpg', 'Mô tả chi tiết về cuốn sách Cha Giàu Cha Nghèo - Những nguyên tắc quản lý tài chính thông minh.', '2026-03-27 20:00:00'),
(5, 5, 'Đắc Nhân Tâm', 'Dale Carnegie', 1936, 'Nghệ thuật giao tiếp và ứng xử', 'dac-nhan-tam.jpg', 'Mô tả chi tiết về cuốn sách Đắc Nhân Tâm - Bí quyết thành công trong giao tiếp và tạo dựng mối quan hệ.', '2026-03-27 20:00:00'),
(6, 1, 'Hoàng Tử Bé', 'Antoine de Saint-Exupéry', 1943, 'Câu chuyện ngụ ngôn đầy cảm xúc', 'hoang-tu-be.jpg', 'Mô tả chi tiết về cuốn sách Hoàng Tử Bé - Hành trình khám phá tình yêu và trách nhiệm.', '2026-03-27 20:00:00'),
(7, 2, 'Vũ Trụ', 'Carl Sagan', 1980, 'Hành trình khám phá vũ trụ', 'vu-tru.jpg', 'Mô tả chi tiết về cuốn sách Vũ Trụ - Carl Sagan đưa người đọc khám phá những điều kỳ diệu của vũ trụ.', '2026-03-27 20:00:00'),
(8, 3, 'Sapiens: Lược Sử Loài Người', 'Yuval Noah Harari', 2011, 'Lịch sử phát triển của nhân loại', 'sapiens.jpg', 'Mô tả chi tiết về cuốn sách Sapiens - Hành trình từ vượn người đến con người hiện đại.', '2026-03-27 20:00:00'),
(9, 4, 'Dạy Con Làm Giàu', 'Robert Kiyosaki', 2000, 'Hướng dẫn tài chính cho trẻ em', 'day-con-lam-giau.jpg', 'Mô tả chi tiết về cuốn sách Dạy Con Làm Giàu - Phương pháp giáo dục tài chính cho con trẻ.', '2026-03-27 20:00:00'),
(10, 5, 'Nhà Lãnh Đạo 360 Độ', 'John C. Maxwell', 2005, 'Phát triển kỹ năng lãnh đạo', 'nha-lanh-dao-360.jpg', 'Mô tả chi tiết về cuốn sách Nhà Lãnh Đạo 360 Độ - Cách phát huy khả năng lãnh đạo ở mọi vị trí.', '2026-03-27 20:00:00'),
(11, 1, 'Tội Ác Và Hình Phạt', 'Fyodor Dostoevsky', 1866, 'Kiệt tác văn học Nga', 'toi-ac-va-hinh-phat.jpg', 'Mô tả chi tiết về cuốn sách Tội Ác Và Hình Phạt - Cuộc đấu tranh tâm lý của con người.', '2026-03-27 20:00:00'),
(12, 2, 'Vật Lý Thiên Văn', 'Neil deGrasse Tyson', 2017, 'Khám phá thiên văn học', 'vat-ly-thien-van.jpg', 'Mô tả chi tiết về cuốn sách Vật Lý Thiên Văn - Những kiến thức cơ bản về vũ trụ.', '2026-03-27 20:00:00'),
(13, 3, 'Lịch Sử Thế Giới', 'J.M. Roberts', 1976, 'Tổng quan lịch sử thế giới', 'lich-su-the-gioi.jpg', 'Mô tả chi tiết về cuốn sách Lịch Sử Thế Giới - Những sự kiện quan trọng của lịch sử nhân loại.', '2026-03-27 20:00:00'),
(14, 4, 'Nghĩ Giàu Làm Giàu', 'Napoleon Hill', 1937, 'Triết lý thành công', 'nghi-giau-lam-giau.jpg', 'Mô tả chi tiết về cuốn sách Nghĩ Giàu Làm Giàu - 13 nguyên tắc để đạt được thành công.', '2026-03-27 20:00:00'),
(15, 5, 'Đi Tìm Lẽ Sống', 'Viktor Frankl', 1946, 'Ý nghĩa của cuộc sống', 'di-tim-le-song.jpg', 'Mô tả chi tiết về cuốn sách Đi Tìm Lẽ Sống - Hành trình tìm kiếm ý nghĩa trong những hoàn cảnh khắc nghiệt.', '2026-03-27 20:00:00'),
(16, 1, 'Chiến Tranh Và Hòa Bình', 'Leo Tolstoy', 1869, 'Sử thi văn học Nga', 'chien-tranh-va-hoa-binh.jpg', 'Mô tả chi tiết về cuốn sách Chiến Tranh Và Hòa Bình - Bức tranh toàn cảnh về xã hội Nga thế kỷ 19.', '2026-03-27 20:00:00'),
(17, 2, 'Giải Mã Gen Người', 'Siddhartha Mukherjee', 2016, 'Lịch sử di truyền học', 'giai-ma-gen-nguoi.jpg', 'Mô tả chi tiết về cuốn sách Giải Mã Gen Người - Hành trình khám phá bộ gen người.', '2026-03-27 20:00:00'),
(18, 3, 'Văn Minh Trung Hoa', 'Will Durant', 1935, 'Lịch sử văn minh Trung Hoa', 'van-minh-trung-hoa.jpg', 'Mô tả chi tiết về cuốn sách Văn Minh Trung Hoa - Những thành tựu văn hóa của Trung Hoa cổ đại.', '2026-03-27 20:00:00'),
(19, 4, 'Đầu Tư Bất Động Sản', 'Robert Kiyosaki', 2005, 'Chiến lược đầu tư hiệu quả', 'dau-tu-bat-dong-san.jpg', 'Mô tả chi tiết về cuốn sách Đầu Tư Bất Động Sản - Những nguyên tắc đầu tư thành công.', '2026-03-27 20:00:00'),
(20, 5, '7 Thói Quen Hiệu Quả', 'Stephen R. Covey', 1989, 'Phát triển bản thân toàn diện', '7-thoi-quen-hieu-qua.jpg', 'Mô tả chi tiết về cuốn sách 7 Thói Quen Hiệu Quả - Hệ thống phát triển cá nhân hiệu quả.', '2026-03-27 20:00:00');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `categoryName` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

INSERT INTO `categories` (`id`, `categoryName`, `description`, `created_at`) VALUES
(1, 'Tiểu thuyết', 'Thể loại tiểu thuyết văn học', '2025-09-30 12:52:33'),
(2, 'Khoa học', 'Sách về khoa học và công nghệ', '2025-09-30 12:52:33'),
(3, 'Lịch sử', 'Sách về lịch sử và văn hóa', '2025-09-30 12:52:33'),
(4, 'Kinh tế', 'Sách về kinh tế và tài chính', '2025-09-30 12:52:33'),
(5, 'Tâm lý', 'Sách về tâm lý học và phát triển bản thân', '2025-09-30 12:52:33');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `comment`
--

CREATE TABLE `comment` (
  `idBinhLuan` int(11) NOT NULL,
  `masp` int(11) DEFAULT NULL,
  `idUser` int(11) DEFAULT NULL,
  `noiDung` text NOT NULL,
  `ngayDang` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `comment`
--

INSERT INTO `comment` (`idBinhLuan`, `masp`, `idUser`, `noiDung`, `ngayDang`) VALUES
(1, 1, 2, 'Sách rất hay và ý nghĩa', '2025-09-30 12:52:33'),
(2, 1, 3, 'Mình rất thích cuốn sách này', '2025-09-30 12:52:33'),
(3, 2, 2, 'Kiến thức khoa học rất bổ ích', '2025-09-30 12:52:33'),
(4, 3, 4, 'Cuốn sách giúp tôi hiểu hơn về lịch sử dân tộc', '2026-03-27 20:00:00'),
(5, 4, 2, 'Bài học tài chính vô cùng quý giá', '2026-03-27 20:00:00'),
(6, 5, 3, 'Sách hay, đáng đọc nhiều lần', '2026-03-27 20:00:00'),
(7, 6, 4, 'Câu chuyện cảm động về tình yêu thương', '2026-03-27 20:00:00'),
(8, 7, 2, 'Khám phá vũ trụ thật thú vị', '2026-03-27 20:00:00'),
(9, 8, 3, 'Sách giúp tôi hiểu hơn về loài người', '2026-03-27 20:00:00'),
(10, 9, 4, 'Phương pháp dạy con rất hiệu quả', '2026-03-27 20:00:00');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `idUser` int(11) DEFAULT NULL,
  `idProduct` int(11) DEFAULT NULL,
  `rating` int(11) DEFAULT NULL CHECK (`rating` >= 1 and `rating` <= 5),
  `content` text DEFAULT NULL,
  `createdAt` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `reviews`
--

INSERT INTO `reviews` (`id`, `idUser`, `idProduct`, `rating`, `content`, `createdAt`) VALUES
(1, 2, 1, 5, 'Sách tuyệt vời, đáng đọc', '2025-09-30 12:52:33'),
(2, 3, 1, 4, 'Nội dung hay nhưng hơi khó hiểu', '2025-09-30 12:52:33'),
(3, 2, 2, 5, 'Kiến thức khoa học rất sâu sắc', '2025-09-30 12:52:33'),
(4, 4, 3, 5, 'Sách lịch sử hay nhất tôi từng đọc', '2026-03-27 20:00:00'),
(5, 2, 4, 5, 'Thay đổi tư duy tài chính của tôi', '2026-03-27 20:00:00'),
(6, 3, 5, 4, 'Nghệ thuật giao tiếp rất thực tế', '2026-03-27 20:00:00'),
(7, 4, 6, 5, 'Cuốn sách đầy cảm hứng', '2026-03-27 20:00:00'),
(8, 2, 7, 5, 'Carl Sagan là bậc thầy về khoa học', '2026-03-27 20:00:00'),
(9, 3, 8, 5, 'Sapiens là cuốn sách phải đọc', '2026-03-27 20:00:00'),
(10, 4, 9, 4, 'Phương pháp hay nhưng cần kiên nhẫn', '2026-03-27 20:00:00'),
(11, 2, 10, 5, 'Sách lãnh đạo rất thực tế', '2026-03-27 20:00:00'),
(12, 3, 11, 5, 'Kiệt tác văn học thế giới', '2026-03-27 20:00:00'),
(13, 4, 12, 4, 'Khoa học thiên văn dễ hiểu', '2026-03-27 20:00:00'),
(14, 2, 13, 5, 'Tổng quan lịch sử thế giới rất hay', '2026-03-27 20:00:00'),
(15, 3, 14, 5, '13 nguyên tắc thành công giá trị', '2026-03-27 20:00:00'),
(16, 4, 15, 5, 'Tìm thấy ý nghĩa cuộc sống', '2026-03-27 20:00:00'),
(17, 2, 16, 5, 'Sử thi vĩ đại của văn học Nga', '2026-03-27 20:00:00'),
(18, 3, 17, 4, 'Di truyền học thú vị nhưng phức tạp', '2026-03-27 20:00:00'),
(19, 4, 18, 5, 'Văn minh Trung Hoa thật rực rỡ', '2026-03-27 20:00:00'),
(20, 2, 19, 4, 'Kiến thức đầu tư hữu ích', '2026-03-27 20:00:00'),
(21, 3, 20, 5, '7 thói quen thay đổi cuộc đời tôi', '2026-03-27 20:00:00');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `taikhoan`
--

CREATE TABLE `taikhoan` (
  `id` int(11) NOT NULL,
  `userName` varchar(100) NOT NULL,
  `matkhau` varchar(255) NOT NULL,
  `soDienThoai` varchar(20) DEFAULT NULL,
  `gmail` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `vai_tro` enum('admin','user') DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `taikhoan`
--

INSERT INTO `taikhoan` (`id`, `userName`, `matkhau`, `soDienThoai`, `gmail`, `created_at`, `vai_tro`) VALUES
(1, 'admin', '123456', '0123456789', 'admin@example.com', '2025-09-30 12:52:33', 'user'),
(2, 'user1', '123456', '0987654321', 'user1@example.com', '2025-09-30 12:52:33', 'user'),
(3, 'user2', '123456', '0912345678', 'user2@example.com', '2025-09-30 12:52:33', 'user'),
(4, 'khanhk', '123', '07979788', 'khanhtmpd10456@gmail.com', '2025-09-30 12:58:32', 'user'),
(5, 'nguyenvana', '123456', '0901234567', 'nguyenvana@example.com', '2026-03-27 20:00:00', 'user'),
(6, 'tranthib', '123456', '0902345678', 'tranthib@example.com', '2026-03-27 20:00:00', 'user'),
(7, 'lehoangc', '123456', '0903456789', 'lehoangc@example.com', '2026-03-27 20:00:00', 'user'),
(8, 'phamthid', '123456', '0904567890', 'phamthid@example.com', '2026-03-27 20:00:00', 'user'),
(9, 'hoangvane', '123456', '0905678901', 'hoangvane@example.com', '2026-03-27 20:00:00', 'user'),
(10, 'ngothif', '123456', '0906789012', 'ngothif@example.com', '2026-03-27 20:00:00', 'user');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `book`
--
ALTER TABLE `book`
  ADD PRIMARY KEY (`id_sbm`),
  ADD KEY `category_id` (`category_id`);

--
-- Chỉ mục cho bảng `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `comment`
--
ALTER TABLE `comment`
  ADD PRIMARY KEY (`idBinhLuan`),
  ADD KEY `masp` (`masp`),
  ADD KEY `idUser` (`idUser`);

--
-- Chỉ mục cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idUser` (`idUser`),
  ADD KEY `idProduct` (`idProduct`);

--
-- Chỉ mục cho bảng `taikhoan`
--
ALTER TABLE `taikhoan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `userName` (`userName`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `book`
--
ALTER TABLE `book`
  MODIFY `id_sbm` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=76;

--
-- AUTO_INCREMENT cho bảng `comment`
--
ALTER TABLE `comment`
  MODIFY `idBinhLuan` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT cho bảng `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT cho bảng `taikhoan`
--
ALTER TABLE `taikhoan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `book`
--
ALTER TABLE `book`
  ADD CONSTRAINT `book_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`);

--
-- Các ràng buộc cho bảng `comment`
--
ALTER TABLE `comment`
  ADD CONSTRAINT `comment_ibfk_1` FOREIGN KEY (`masp`) REFERENCES `book` (`id_sbm`),
  ADD CONSTRAINT `comment_ibfk_2` FOREIGN KEY (`idUser`) REFERENCES `taikhoan` (`id`);

--
-- Các ràng buộc cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`idUser`) REFERENCES `taikhoan` (`id`),
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`idProduct`) REFERENCES `book` (`id_sbm`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
