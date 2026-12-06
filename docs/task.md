# Task list

Team: Tech Lead / Dev1 / Dev2 / QA

## 1. App shell + màn hình kèo nhậu mẫu

- Role: Dev1 (グエン・ヴァン・トゥアン・ミン)
- What to do: Tạo `static/index.html`, `static/style.css`, `static/app.js` chạy bằng double-click (không server/build). Màn hình "Quỹ Đen & Chia Tiền Không Quạu" có kèo mẫu, >=4 thành viên, >=3 món, nút "Chia tiền" và khu vực kết quả. Dùng mock data, UI tiếng Việt, emoji/màu, không ảnh, không API thật/login.
- Done when: Mở `static/index.html` thấy màn hình app. Thấy kèo mẫu (tên quán, ngày/giờ, chủ chi), 5 thành viên và 4 món (tên/SL/đơn giá). Bấm "Chia tiền" thì hiện khu vực kết quả, không có lỗi trong Console.
- Files touched: `static/index.html`, `static/style.css`, `static/app.js`
- Depends on: none

## 2. Chốt luật chia tiền và dữ liệu mẫu

- Role: Tech Lead
- What to do: Review Task 1, chốt các luật chia tiền (làm tròn 1.000đ, chủ chi trả 0đ, VAT/phí dịch vụ/giảm giá, điều kiện từ chối) theo `docs/requirements.md`, và ghi lại thành tài liệu để Dev2 làm theo.
- Done when: `docs/rules.md` liệt kê từng luật kèm ví dụ số, mỗi luật kiểm tra được bằng một phép tính tay. Task 1 đã được review và merge.
- Files touched: `docs/rules.md`
- Depends on: 1

## 3. Tính tiền theo món, VAT, phí và giảm giá

- Role: Dev2
- What to do: Trong `static/app.js`, thay phép chia đều bằng phép chia theo luật của Task 2: món chọn người nào thì chia cho người đó, món không chọn ai thì chia đều cả nhóm, cộng VAT/phí dịch vụ theo %, trừ giảm giá cố định, làm tròn 1.000đ, phần lệch tính vào chủ chi.
- Done when: Với 4 món mẫu, bấm "Chia tiền" thì bảng kết quả khớp với ví dụ trong `docs/rules.md`. Chủ chi hiện "0đ". Tổng tiền các thành viên cộng với phần của chủ chi bằng tổng hóa đơn.
- Files touched: `static/app.js`
- Depends on: 2

## 4. Kiểm tra màn hình bằng tay (QA)

- Role: QA
- What to do: Checkout branch, mở `static/index.html` và đi qua từng điều kiện hoàn thành của Task 1 và Task 3. Ghi lại bước làm, kết quả mong đợi, kết quả thực tế.
- Done when: `docs/qa.md` có bảng kiểm tra cho mỗi task, mỗi dòng ghi Đạt hoặc Không đạt. Mọi dòng Không đạt có bước tái hiện cụ thể.
- Files touched: `docs/qa.md`
- Depends on: 1, 3

## 5. Thêm và xóa thành viên

- Role: Dev1
- What to do: Thêm ô nhập tên và nút "Thêm" cho thành viên, nút xóa trên mỗi thành viên. Khi xóa thành viên thì bỏ luôn người đó khỏi danh sách người tham gia của các món.
- Done when: Nhập tên rồi bấm "Thêm" thì thành viên mới hiện trong danh sách. Bấm "Thêm" với ô trống thì hiện chữ đỏ "Nhập tên thành viên". Bấm xóa thì thành viên biến mất. Không có lỗi trong Console.
- Files touched: `static/index.html`, `static/style.css`, `static/app.js`
- Depends on: 1

## 6. Thêm, sửa, xóa món

- Role: Dev1
- What to do: Thêm form nhập món (tên, số lượng, đơn giá), nút sửa và xóa trên mỗi dòng. Tổng cộng cập nhật ngay.
- Done when: Thêm món mới thì dòng mới và tổng cộng cập nhật. Sửa số lượng thì thành tiền đổi theo. Nhập số lượng 0 hoặc đơn giá âm thì hiện chữ đỏ và không lưu. Xóa món thì dòng biến mất.
- Files touched: `static/index.html`, `static/style.css`, `static/app.js`
- Depends on: 5

## 7. Chọn người tham gia từng món và chọn chủ chi

- Role: Dev2
- What to do: Mỗi món có ô tick chọn thành viên. Không tick ai thì chia đều cả nhóm. Thêm ô chọn chủ chi (chỉ 1 người).
- Done when: Tick 2 người cho "Gà nướng" rồi bấm "Chia tiền" thì chỉ 2 người đó chịu tiền món này. Bỏ hết tick thì chia đều cả nhóm. Đổi chủ chi thì người đó hiện "0đ" ở kết quả.
- Files touched: `static/app.js`, `static/index.html`
- Depends on: 3, 6

## 8. Nhập VAT, phí dịch vụ, giảm giá và các điều kiện từ chối

- Role: Dev2
- What to do: Thêm ô nhập VAT (%), phí dịch vụ (%), giảm giá (đ). Chặn bấm "Chia tiền" khi dưới 2 thành viên, không có món, hoặc chưa chọn chủ chi, và hiện lý do. Giảm giá làm tổng nhỏ hơn 0 thì tính là 0đ.
- Done when: Xóa còn 1 thành viên rồi bấm "Chia tiền" thì hiện "Cần ít nhất 2 thành viên để chia tiền". Xóa hết món thì hiện "Hãy thêm ít nhất 1 món". Nhập giảm giá lớn hơn tổng thì kết quả là 0đ. VAT 10% làm tổng tăng đúng 10%.
- Files touched: `static/app.js`, `static/index.html`
- Depends on: 7

## 9. Lưu dữ liệu vào localStorage

- Role: Dev2
- What to do: Lưu kèo, thành viên, món vào `localStorage`. Mở lại trang thì khôi phục. Lần đầu mở thì dùng dữ liệu mẫu của Task 1.
- Done when: Thêm một thành viên, tải lại trang (F5) thì thành viên đó vẫn còn. Xóa `localStorage` rồi tải lại thì hiện lại dữ liệu mẫu.
- Files touched: `static/app.js`
- Depends on: 6

## 10. Thông tin ngân hàng và mã VietQR

- Role: Dev1
- What to do: Thêm form ngân hàng của chủ chi (mã ngân hàng, số tài khoản, tên tài khoản). Sau khi chia tiền thì chọn một thành viên để hiện mã VietQR theo số tiền người đó phải trả.
- Done when: Chưa nhập ngân hàng thì hiện "Hãy nhập thông tin ngân hàng". Nhập đủ rồi chọn "Tuấn Minh" thì hiện mã QR với đúng số tiền ở bảng kết quả. Chủ chi không có mã QR.
- Files touched: `static/index.html`, `static/style.css`, `static/app.js`
- Depends on: 8

## 11. Tin nhắn nhắc nợ 3 mức và nút sao chép

- Role: Dev1
- What to do: Tạo tin nhắn nhắc nợ theo 3 mức (nhẹ nhàng / kiểu bạn bè trêu / thông báo cuối cùng) cho thành viên được chọn, kèm số tiền và nút "Sao chép".
- Done when: Chọn mức "Thông báo cuối cùng" cho một thành viên thì tin nhắn có tên, số tiền đúng với kết quả. Bấm "Sao chép" thì hiện "Đã sao chép". Chủ chi không có tin nhắn nhắc nợ.
- Files touched: `static/index.html`, `static/style.css`, `static/app.js`
- Depends on: 8

## 12. Chia màn hình thành 3 phần

- Role: Tech Lead
- What to do: Tách giao diện thành 3 màn hình theo `docs/requirements.md` (tạo kèo, món và chia tiền, thu tiền và nhắc nợ), chuyển bằng nút, không dùng thư viện. Review code của Dev1 và Dev2.
- Done when: Có 3 nút chuyển màn hình, mỗi nút hiện đúng nội dung của màn hình đó. Dữ liệu đã nhập vẫn còn khi chuyển qua lại. Không có lỗi trong Console.
- Files touched: `static/index.html`, `static/app.js`
- Depends on: 10, 11

## 13. Kiểm tra toàn bộ luồng và các trường hợp lỗi (QA)

- Role: QA
- What to do: Chạy cả luồng từ tạo kèo đến nhắc nợ, và thử các trường hợp bị từ chối, làm tròn, tải lại trang. Ghi vào `docs/qa.md`.
- Done when: `docs/qa.md` có dòng Đạt hoặc Không đạt cho Task 5 đến 12. Mỗi dòng Không đạt có bước tái hiện. Có kết quả của thao tác trình bày: "Bấm Chia tiền thì hiện bảng mỗi người phải trả bao nhiêu và mã VietQR của chủ chi."
- Files touched: `docs/qa.md`
- Depends on: 12

## Count

- Tech Lead: 2 (Task 2, 12)
- Dev1: 5 (Task 1, 5, 6, 10, 11)
- Dev2: 4 (Task 3, 7, 8, 9)
- QA: 2 (Task 4, 13)
