using Microsoft.AspNetCore.Mvc;
using PerfumeHaven.Models;
using System.Linq;

namespace PerfumeHaven.Controllers
{
    public class HomeController : Controller
    {
        private readonly AppDbContext _context;

        public HomeController(AppDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            // Lấy 3 sản phẩm nổi bật
            var featuredProducts = _context.Products.Take(3).ToList();
            return View(featuredProducts);
        }

        public IActionResult About() => View();
        public IActionResult Contact() => View();
    }
}
