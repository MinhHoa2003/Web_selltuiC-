using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Datas.ViewModels;
using Models.Models;
using Services.Interfaces.Services;
using System.Text;

namespace Web.Admin.Controllers
{
    public class LoginController : Controller
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly SignInManager<AppUser> _signInManager;
        private readonly ILogger<LoginController> _logger;
        private readonly IAuthService _authService;

        public LoginController(UserManager<AppUser> userManager, SignInManager<AppUser> signInManager,
                        ILogger<LoginController> logger, IAuthService authService)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _logger = logger;
            _authService = authService;
        }

        public IActionResult Index()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Login(LoginViewModel input)
        {
            if (ModelState.IsValid)
            {
                var result = await _signInManager.PasswordSignInAsync(input.UserName, input.Password, input.RememberMe, lockoutOnFailure: true);

                if (result.Succeeded)
                {
                    var user = await _userManager.FindByNameAsync(input.UserName);

                    var isAdmin = await _userManager.IsInRoleAsync(user, "Admin");

                    if (isAdmin)
                    {
                        _logger.LogInformation($"Admin {input.UserName} đã đăng nhập vào hệ thống.");
                        return RedirectToAction("Index", "Home");
                    }
                    else
                    {
                        _logger.LogWarning($"User {input.UserName} Cố gắng đăng nhập mà không có quyền quản trị viên.");
                        ModelState.AddModelError(string.Empty, "Bạn không có quyền truy cập vào khu vực này.");
                        return View("Index");
                    }
                }
                else if (result.IsLockedOut)
                {
                    _logger.LogWarning($"Tài khoản người dùng bị khóa.");
                    ModelState.AddModelError(string.Empty, $"Tài khoản người dùng bị khóa.");

                    return View("Index");
                }
                else if (result.IsNotAllowed)
                {
                    _logger.LogWarning($"Tài khoản người dùng không được chấp nhận.");
                    ModelState.AddModelError(string.Empty, $"Tài khoản người dùng không được chấp nhận.");

                    return View("Index");
                }
                else
                {
                    ModelState.AddModelError(string.Empty, $"Lỗi khi đăng nhập.");
                    return View("Index");
                }
            }

            return View("Index");
        }

        [HttpPost]
        public async Task<IActionResult> ForgotPassword(string email)
        {
            var res = await _authService.ForgetPasword(email);
            if (res.Success)
            {
                return Ok(res);
            }
            else
            {
                return BadRequest(res);
            }
        }


        [HttpPost]
        public async Task<IActionResult> Logout()
        {
            await _signInManager.SignOutAsync();

            return RedirectToAction(nameof(Index));
        }
    }
}
