# Hướng dẫn chạy Project ASP.NET Core MVC - Perfume Haven

Hệ thống này được xây dựng bằng ASP.NET Core MVC, C# và SQL Server.

## 1. Yêu cầu hệ thống
- Visual Studio 2022 (hoặc mới hơn)
- .NET 6.0 SDK hoặc .NET 8.0 SDK
- SQL Server (LocalDB hoặc SQL Server Express)

## 2. Các bước cài đặt
1. **Tạo Database:**
   - Mở SQL Server Management Studio (SSMS).
   - Chạy file `Database.sql` để tạo cơ sở dữ liệu và bảng.

2. **Mở Project trong Visual Studio:**
   - Tạo một project mới: `ASP.NET Core Web App (Model-View-Controller)`.
   - Copy các file trong thư mục `Models` và `Controllers` vào project của bạn.

3. **Cấu hình Connection String:**
   - Mở file `appsettings.json`.
   - Thêm đoạn mã sau:
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=PerfumeDB;Trusted_Connection=True;MultipleActiveResultSets=true"
   }
   ```

4. **Cài đặt NuGet Packages:**
   - `Microsoft.EntityFrameworkCore.SqlServer`
   - `Microsoft.EntityFrameworkCore.Tools`

5. **Chạy ứng dụng:**
   - Nhấn `F5` hoặc nút `Start` trong Visual Studio.

## 3. Tài khoản mặc định
- **Admin:** admin / admin123
- **User:** Bạn có thể đăng ký tài khoản mới trên giao diện.

---
*Lưu ý: Phiên bản React/TypeScript đang chạy trong preview là bản demo hoàn chỉnh để bạn trải nghiệm giao diện và tính năng ngay lập tức.*
