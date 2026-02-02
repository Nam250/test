using System.ComponentModel.DataAnnotations;

namespace FurnitureShop.API.DTOs
{
    /// <summary>
    /// DTO cho đăng ký tài khoản mới
    /// </summary>
    public record RegisterDto(
        [Required][StringLength(50, MinimumLength = 3)] string Username,
        [Required][EmailAddress] string Email,
        [Required][StringLength(100, MinimumLength = 6)] string Password,
        [Required][StringLength(100)] string FullName
    );

    /// <summary>
    /// DTO cho đăng nhập
    /// </summary>
    public record LoginDto(
        [Required] string Username,
        [Required] string Password
    );

    /// <summary>
    /// DTO cho yêu cầu gửi OTP reset password
    /// </summary>
    public record ForgotPasswordDto(
        [Required][EmailAddress] string Email
    );

    /// <summary>
    /// DTO cho xác thực OTP
    /// </summary>
    public record VerifyOtpDto(
        [Required][EmailAddress] string Email,
        [Required][StringLength(6, MinimumLength = 6)] string Code
    );

    /// <summary>
    /// DTO cho xác nhận reset password với OTP
    /// </summary>
    public record ResetPasswordDto(
        [Required][EmailAddress] string Email,
        [Required][StringLength(6, MinimumLength = 6)] string Code,
        [Required][StringLength(100, MinimumLength = 6)] string NewPassword
    );

    /// <summary>
    /// DTO kết quả trả về cho các API Authentication
    /// </summary>
    public record AuthResponseDto(
        bool Success,
        string Message,
        string? Token = null,
        UserInfoDto? User = null
    );

    /// <summary>
    /// DTO thông tin user trả về (không bao gồm password)
    /// </summary>
    public record UserInfoDto(
        int UserId,
        string Username,
        string Email,
        string FullName,
        string Role
    );
}
