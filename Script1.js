const DU_LIEU_DU_AN = {
    portfolio: {
        nhom: "Website",
        ten: "Website Portfolio Cá Nhân",
        baiToan: "Sinh viên Công nghệ thông tin cần một trang web tập trung để trình bày hồ sơ học tập, kỹ năng chuyên môn và các bài tập lớn một cách trực quan, chuẩn ngữ nghĩa và tương thích trên mọi kích thước màn hình.",
        chucNang: [
            "Thanh điều hướng bám đầu trang kèm menu thu gọn trên điện thoại.",
            "Bộ lọc dự án theo từng nhóm chuyên môn và hộp thoại xem chi tiết từng sản phẩm.",
            "Chuyển đổi giao diện Sáng/Tối và lưu tự động bằng localStorage.",
            "Kiểm tra tính hợp lệ của biểu mẫu liên hệ trực tiếp bằng JavaScript thuần."
        ],
        dongGop: "Tự lên cấu trúc HTML5 ngữ nghĩa, thiết kế hệ thống biến CSS3 (Flexbox & Grid) và lập trình toàn bộ các hàm xử lý sự kiện JavaScript không dùng thư viện ngoài.",
        khoKhan: "Thanh điều hướng cố định dễ che mất tiêu đề khu vực khi nhấn liên kết neo và hộp thoại chi tiết cần hỗ trợ đóng bằng phím Escape. Giải pháp là sử dụng thuộc tính scroll-padding-top trong CSS và thẻ dialog chuẩn HTML5.",
        ketQua: "Hoàn thiện trang web chạy mượt mà ở các mốc 390px, 768px và 1280px, nắm vững cách tổ chức mã nguồn sạch và tách biệt cấu trúc, giao diện, hành vi."
    },
    dulich: {
        nhom: "Website",
        ten: "Trang Cẩm Nang Du Lịch Đà Nẵng",
        baiToan: "Xây dựng trang web thông tin giúp du khách và tân sinh viên tra cứu nhanh các điểm đến nổi bật, ẩm thực địa phương và gợi ý lịch trình khám phá Đà Nẵng.",
        chucNang: [
            "Trình bày danh sách địa điểm theo dạng thẻ lưới tự động co giãn theo khung hình.",
            "Phân chia khu vực nội dung rõ ràng với hiệu ứng chuyển trạng thái mượt khi di chuột.",
            "Tối ưu tỷ lệ khung hình ảnh giúp không bị méo trên thiết bị di động."
        ],
        dongGop: "Thực hiện toàn bộ mã HTML5 và CSS3 cho bài tập thực hành học phần Thiết kế Web (mức độ hoàn thiện 95%).",
        khoKhan: "Các thẻ nội dung có độ dài văn bản khác nhau gây lệch chiều cao hàng. Đã khắc phục bằng CSS Grid kết hợp Flexbox bên trong từng thẻ để căn đều phần chân thẻ.",
        ketQua: "Hiểu sâu cách phối hợp Grid cho bố cục tổng thể và Flexbox cho các thành phần bên trong."
    },
    giaodien: {
        nhom: "Thiết kế giao diện",
        ten: "Giao Diện Bảng Điều Khiển Học Tập",
        baiToan: "Tạo mẫu giao diện theo dõi tiến độ tín chỉ, lịch học trong tuần và ghi chú bài tập dành cho sinh viên đại học.",
        chucNang: [
            "Bố cục bảng điều khiển gồm thanh điều hướng bên trái và lưới thẻ thống kê trực quan.",
            "Hệ thống biến màu nhất quán hỗ trợ chuyển đổi nhanh giữa hai bảng màu.",
            "Trạng thái focus-visible rõ ràng hỗ trợ điều hướng bằng bàn phím."
        ],
        dongGop: "Tự thiết kế giao diện và hiện thực hóa bằng HTML5, CSS3 thuần để luyện tập tư duy trình bày sản phẩm (mức độ hoàn thiện 85%).",
        khoKhan: "Sắp xếp nhiều khối thông tin trên màn hình nhỏ 390px mà không gây rối mắt. Đã giải quyết bằng cách chuyển lưới đa cột sang một cột và ưu tiên thứ tự thông tin quan trọng.",
        ketQua: "Rèn luyện khả năng phân cấp thị giác, chọn độ tương phản màu chữ đạt chuẩn dễ đọc."
    }
};

function khoiTaoGiaoDienSangToi() {
    const nutDoiGiaoDien = document.getElementById("nut-doi-giao-dien");
    const khoaLuuTru = "giao-dien-portfolio";
    const giaoDienDaLuu = localStorage.getItem(khoaLuuTru);

    if (giaoDienDaLuu === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        nutDoiGiaoDien.setAttribute("aria-pressed", "true");
    }

    nutDoiGiaoDien.addEventListener("click", function () {
        const dangToi = document.documentElement.getAttribute("data-theme") === "dark";
        if (dangToi) {
            document.documentElement.removeAttribute("data-theme");
            localStorage.setItem(khoaLuuTru, "light");
            nutDoiGiaoDien.setAttribute("aria-pressed", "false");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem(khoaLuuTru, "dark");
            nutDoiGiaoDien.setAttribute("aria-pressed", "true");
        }
    });
}

function khoiTaoMenuDiDong() {
    const nutMoMenu = document.getElementById("nut-mo-menu");
    const thanhDieuHuong = document.querySelector(".thanh-dieu-huong");
    const cacLienKetMenu = document.querySelectorAll(".lien-ket-menu");

    function dongMenu() {
        thanhDieuHuong.classList.remove("dang-mo");
        nutMoMenu.setAttribute("aria-expanded", "false");
    }

    nutMoMenu.addEventListener("click", function () {
        const dangMo = thanhDieuHuong.classList.toggle("dang-mo");
        nutMoMenu.setAttribute("aria-expanded", String(dangMo));
    });

    cacLienKetMenu.forEach(function (lienKet) {
        lienKet.addEventListener("click", function () {
            dongMenu();
        });
    });

    document.addEventListener("keydown", function (suKien) {
        if (suKien.key === "Escape" && thanhDieuHuong.classList.contains("dang-mo")) {
            dongMenu();
            nutMoMenu.focus();
        }
    });
}

function khoiTaoLocDuAn() {
    const cacNutLoc = document.querySelectorAll(".nut-loc");
    const cacTheDuAn = document.querySelectorAll(".the-du-an");

    cacNutLoc.forEach(function (nut) {
        nut.addEventListener("click", function () {
            const nhomChon = nut.getAttribute("data-nhom");

            cacNutLoc.forEach(function (item) {
                item.classList.remove("dang-chon");
            });
            nut.classList.add("dang-chon");

            cacTheDuAn.forEach(function (the) {
                const nhomCuaThe = the.getAttribute("data-nhom");
                if (nhomChon === "tat-ca" || nhomCuaThe === nhomChon) {
                    the.classList.remove("bi-an");
                } else {
                    the.classList.add("bi-an");
                }
            });
        });
    });
}

function khoiTaoHopThoaiDuAn() {
    const hopThoai = document.getElementById("hop-thoai-du-an");
    const nutDong = document.getElementById("nut-dong-hop-thoai");
    const nhomHopThoai = document.getElementById("nhom-hop-thoai");
    const tieuDeHopThoai = document.getElementById("tieu-de-hop-thoai");
    const noiDungHopThoai = document.getElementById("noi-dung-hop-thoai");
    const cacNutXemChiTiet = document.querySelectorAll(".nut-xem-chi-tiet");
    let nutMoGanNhat = null;

    function hienThiChiTiet(maDuAn) {
        const duAn = DU_LIEU_DU_AN[maDuAn];
        if (!duAn) {
            return;
        }

        nhomHopThoai.textContent = duAn.nhom;
        tieuDeHopThoai.textContent = duAn.ten;

        const danhSachChucNangHTML = duAn.chucNang
            .map(function (muc) {
                return "<li>" + muc + "</li>";
            })
            .join("");

        noiDungHopThoai.innerHTML =
            '<div class="muc-chi-tiet-hop-thoai">' +
            "<h4>Bài toán cần giải quyết</h4>" +
            "<p>" + duAn.baiToan + "</p>" +
            "</div>" +
            '<div class="muc-chi-tiet-hop-thoai">' +
            "<h4>Các chức năng chính</h4>" +
            "<ul>" + danhSachChucNangHTML + "</ul>" +
            "</div>" +
            '<div class="muc-chi-tiet-hop-thoai">' +
            "<h4>Đóng góp cá nhân</h4>" +
            "<p>" + duAn.dongGop + "</p>" +
            "</div>" +
            '<div class="muc-chi-tiet-hop-thoai">' +
            "<h4>Khó khăn và cách xử lý</h4>" +
            "<p>" + duAn.khoKhan + "</p>" +
            "</div>" +
            '<div class="muc-chi-tiet-hop-thoai">' +
            "<h4>Kết quả và bài học rút ra</h4>" +
            "<p>" + duAn.ketQua + "</p>" +
            "</div>";

        hopThoai.showModal();
    }

    cacNutXemChiTiet.forEach(function (nut) {
        nut.addEventListener("click", function () {
            nutMoGanNhat = nut;
            const maDuAn = nut.getAttribute("data-ma-du-an");
            hienThiChiTiet(maDuAn);
        });
    });

    nutDong.addEventListener("click", function () {
        hopThoai.close();
    });

    hopThoai.addEventListener("click", function (suKien) {
        const khung = hopThoai.getBoundingClientRect();
        const bamNgoaiKhung =
            suKien.clientX < khung.left ||
            suKien.clientX > khung.right ||
            suKien.clientY < khung.top ||
            suKien.clientY > khung.bottom;

        if (bamNgoaiKhung) {
            hopThoai.close();
        }
    });

    hopThoai.addEventListener("close", function () {
        if (nutMoGanNhat) {
            nutMoGanNhat.focus();
        }
    });
}

function khoiTaoKiemTraBieuMau() {
    const bieuMau = document.getElementById("bieu-mau-lien-he");
    const truongHoTen = document.getElementById("ho-ten");
    const truongEmail = document.getElementById("email");
    const truongChuDe = document.getElementById("chu-de");
    const truongNoiDung = document.getElementById("noi-dung");

    const loiHoTen = document.getElementById("loi-ho-ten");
    const loiEmail = document.getElementById("loi-email");
    const loiChuDe = document.getElementById("loi-chu-de");
    const loiNoiDung = document.getElementById("loi-noi-dung");
    const thongBaoThanhCong = document.getElementById("thong-bao-thanh-cong");

    function datLoi(truong, phanTuLoi, thongBao) {
        phanTuLoi.textContent = thongBao;
        truong.setAttribute("aria-invalid", thongBao ? "true" : "false");
    }

    function kiemTraEmailHopLe(giaTri) {
        const bieuThucEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return bieuThucEmail.test(giaTri);
    }

    bieuMau.addEventListener("submit", function (suKien) {
        suKien.preventDefault();
        thongBaoThanhCong.hidden = true;
        thongBaoThanhCong.textContent = "";

        let hopLe = true;
        const giaTriHoTen = truongHoTen.value.trim();
        const giaTriEmail = truongEmail.value.trim();
        const giaTriChuDe = truongChuDe.value.trim();
        const giaTriNoiDung = truongNoiDung.value.trim();

        if (giaTriHoTen.length === 0) {
            datLoi(truongHoTen, loiHoTen, "Vui lòng nhập họ tên (không được chỉ chứa khoảng trắng).");
            hopLe = false;
        } else {
            datLoi(truongHoTen, loiHoTen, "");
        }

        if (giaTriEmail.length === 0) {
            datLoi(truongEmail, loiEmail, "Vui lòng nhập địa chỉ email.");
            hopLe = false;
        } else if (!kiemTraEmailHopLe(giaTriEmail)) {
            datLoi(truongEmail, loiEmail, "Địa chỉ email chưa đúng định dạng (ví dụ: ten@gmail.com).");
            hopLe = false;
        } else {
            datLoi(truongEmail, loiEmail, "");
        }

        if (giaTriChuDe.length === 0) {
            datLoi(truongChuDe, loiChuDe, "Vui lòng nhập chủ đề liên hệ.");
            hopLe = false;
        } else if (giaTriChuDe.length < 5) {
            datLoi(truongChuDe, loiChuDe, "Chủ đề cần có ít nhất 5 ký tự.");
            hopLe = false;
        } else {
            datLoi(truongChuDe, loiChuDe, "");
        }

        if (giaTriNoiDung.length === 0) {
            datLoi(truongNoiDung, loiNoiDung, "Vui lòng nhập nội dung tin nhắn.");
            hopLe = false;
        } else if (giaTriNoiDung.length < 20) {
            datLoi(truongNoiDung, loiNoiDung, "Nội dung cần có ít nhất 20 ký tự.");
            hopLe = false;
        } else {
            datLoi(truongNoiDung, loiNoiDung, "");
        }

        if (hopLe) {
            thongBaoThanhCong.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
            thongBaoThanhCong.hidden = false;
            bieuMau.reset();
        }
    });
}

function khoiTaoNutVeDauTrang() {
    const nutVeDauTrang = document.getElementById("nut-ve-dau-trang");

    nutVeDauTrang.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

function khoiTaoDanhDauMenuKhiCuon() {
    const cacMucMenu = document.querySelectorAll(".lien-ket-menu");
    const danhSachId = ["trang-chu", "gioi-thieu", "ky-nang", "du-an", "lien-he"];

    window.addEventListener("scroll", function () {
        const viTriCuon = window.scrollY + 140;
        let idHienTai = "trang-chu";

        danhSachId.forEach(function (id) {
            const khuVuc = document.getElementById(id);
            if (khuVuc && viTriCuon >= khuVuc.offsetTop) {
                idHienTai = id;
            }
        });

        cacMucMenu.forEach(function (lienKet) {
            const dich = lienKet.getAttribute("href");
            if (dich === "#" + idHienTai) {
                lienKet.classList.add("dang-chon");
            } else {
                lienKet.classList.remove("dang-chon");
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", function () {
    khoiTaoGiaoDienSangToi();
    khoiTaoMenuDiDong();
    khoiTaoLocDuAn();
    khoiTaoHopThoaiDuAn();
    khoiTaoKiemTraBieuMau();
    khoiTaoNutVeDauTrang();
    khoiTaoDanhDauMenuKhiCuon();
});