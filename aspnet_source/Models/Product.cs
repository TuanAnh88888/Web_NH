using System.ComponentModel.DataAnnotations;

namespace PerfumeHaven.Models
{
    public class Product
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "Tên nước hoa không được để trống")]
        public string Name { get; set; }

        [Required]
        public string Brand { get; set; }

        [Range(0, double.MaxValue)]
        public decimal Price { get; set; }

        public int Quantity { get; set; }

        public string Description { get; set; }

        public string Image { get; set; }
    }
}
