let correctAccount = "admin";
let correctPassword = "12345";
let numberOfEntries = 0;
let maxNumberOfEntries = 3;
let loginSuccess = false;

do {
    let account = prompt("Mời bạn nhập tài khoản : ");
    account = account ? account.trim().toLowerCase() : "";
    let password = prompt("Mời bạn nhập mật khẩu : ");
    password = password ? password.trim().toLowerCase() : "";

    if (account === correctAccount && password === correctPassword) {
        alert("Đăng nhập thành công !");
        loginSuccess = true;
        break;
    } else {
        numberOfEntries++;
        if (account !== correctAccount && password !== correctPassword) {
            alert("Sai cả tài khoản và mật khẩu ! Hãy nhập lại ! Còn " + (maxNumberOfEntries - numberOfEntries) + " lần thử");
        } else if (account !== "admin") {
            alert("Sai tài khoản ! Hãy nhập lại ! Còn " + (maxNumberOfEntries - numberOfEntries) + " lần thử");
        } else {
            alert("Sai mật khẩu ! Hãy nhập lại ! Còn " + (maxNumberOfEntries - numberOfEntries) + " lần thử");
        }
    }
} while (numberOfEntries < maxNumberOfEntries);

if (!loginSuccess) {
    alert("Tài khoản của bạn đã bị khóa vì đã nhập sai 3 lần !");
} else {
    let choice;

    do {
        choice = +prompt("--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN ---\n" +
            "1 - Phân loại mã số sách (Số nguyên chẵn/lẻ) \n" +
            "2 - Thiết kế bản đồ kho sách (Dạng lưới) \n" +
            "3 - Dự toán phí bảo trì sách theo năm \n" +
            "4 - Tìm mã số sách may mắn (Số nguyên tố/Số đặc biệt) \n" +
            "5 - Thoát "
        );

        switch (choice) {
            case 1: {
                let totalBook = 0;
                let scienceBook = 0;
                let artBook = 0;
                let bookID;

                alert("Nhập các mã số sách (Nhập 0 để dừng lại):");

                while (true) {
                    bookID = +prompt("Mời bạn nhập mã sách : ");
                    if (isNaN(bookID)) {
                        console.log("Hãy nhập số nguyên !");
                        continue;
                    }
                    if (bookID === 0) {
                        break;
                    }
                    totalBook++;

                    if (bookID % 2 === 0) {
                        scienceBook++;
                    } else {
                        artBook++;
                    }
                }
                console.log(`
                Tổng số sách là : ${totalBook}
                Số sách có mã chẵn (Sách Khoa Học) : ${scienceBook}
                Số sách có mã lẻ (Sách Nghệ Thuật) : ${artBook}
                    `)
                alert("Đã phân loại xong ! Ấn F12 để xem kết quả !");
                break;
            }

            case 2: {
                let row = +prompt("Nhập số hàng của kho sách : ");
                let col = +prompt("Nhập số cột của kho sách : ");

                if (isNaN(row) || isNaN(col) || row <= 0 || col <= 0) {
                    alert("Số cột và số hàng phải là số dương");
                    continue;
                }

                for (let i = 1; i <= row; i++) {
                    let bookShelf = "";
                    for (let j = 1; j <= col; j++) {
                        let area = `[${i} - ${j}]`;
                        if (i === j) {
                            area += "(Kệ ưu tiên)";
                        }
                        bookShelf += area + " ";
                    }
                    console.log(bookShelf);
                }
                alert("Đã sắp xếp xong ! Ấn F12 để xem kết quả !");
                break;
            }

            case 3: {
                let numberOfBookAvailable = +prompt("Nhập số lượng sách hiện có : ");
                let maintenanceFeePerBook = +prompt("Nhập phí bảo trì cho 1 cuốn : ");
                let numberOfYearEstimated = +prompt("Nhập số năm dự toán : ");

                if (isNaN(numberOfBookAvailable) || isNaN(maintenanceFeePerBook) || isNaN(numberOfYearEstimated)) {
                    alert("Phải nhập số !");
                    continue;
                }

                let totalPrice;
                for (let year = 1; year <= numberOfYearEstimated; year++) {
                    totalPrice = numberOfBookAvailable * maintenanceFeePerBook;
                    console.log(`Năm ${year} : ${totalPrice} VNĐ (Đơn giá : ${maintenanceFeePerBook} / cuốn)`);
                    maintenanceFeePerBook = +Math.round(maintenanceFeePerBook * 1.1);
                }
                alert("Đã tính phí bảo trì xong ! Ấn F12 để xem kết quả !");
                break;
            }

            case 4: {
                let luckyNumber = +prompt("Bạn muốn kiểm tra các mã sách từ 1 đến bao nhiêu?");
                if (isNaN(luckyNumber) || luckyNumber < 0) {
                    alert("Mã sách không hợp lệ !");
                    break;
                }

                let luckyCount = 0;
                let luckyList = "";
                for (let i = 1; i <= luckyNumber; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        luckyList += i + " ";
                        luckyCount++;
                    };
                }

                console.log(`--- Danh sách mã sách may mắn (Bội số của 3, không chia hết cho 5) ---
                Các mã sách may mắn : ${luckyList}
                Tổng có ${luckyCount} mã sách may mắn
                    `);
                alert("Đã tìm ra mã sách may mắn ! Ấn F12 để xem kết quả !");
                break;
            }

            case 5: {
                alert("Hệ thống đang đăng xuất ... Hẹn gặp lại !");
                break;
            }
            default: {
                alert("Lựa chọn không hợp lệ ! Hãy nhập lại !");
            }
        }
    } while (choice !== 5);
}