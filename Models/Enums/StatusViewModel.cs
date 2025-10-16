using System.ComponentModel.DataAnnotations;

namespace Models.Enums
{
    public enum StatusViewModel
    {
        //Lock = 0,
        //Active = 1,
        [Display(Name = "Đã khóa")]
        Lock = 0,

        [Display(Name = "Đang hoạt động")]
        Active = 1
    }
}
