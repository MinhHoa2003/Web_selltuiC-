using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;
using Datas.Data;
using Models.Models;
using System.Text.Json;

namespace Datas.SeedData
{
    public static class UserDataSeedContributor
    {
        public static async Task UserSeederAsync(CameraNowContext context, IServiceProvider service)
        {
            try
            {
                if (!context.Users.Any())
                {
                    var userManager = service.GetRequiredService<UserManager<AppUser>>();

                    var userAdmin = new List<AppUser>
                        {
                            new AppUser{ FullName = "ADmin", UserName = "Admin", Birthday = DateTime.SpecifyKind(new DateTime(2003, 06, 28), DateTimeKind.Utc), Address = "Đại Tập - Hưng Yên", Email = "minhhoa2003@gmail.com", PhoneNumber = "0334237519", EmailConfirmed = true },
                        };

                    foreach (var item in userAdmin)
                    {
                        var adminResult = await userManager.CreateAsync(item, "@Abc123456");

                        if (adminResult.Succeeded)
                        {
                            await userManager.AddToRoleAsync(item, "Admin");
                        }
                    }

                    await context.SaveChangesAsync();
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
            }
        }
    }
}
