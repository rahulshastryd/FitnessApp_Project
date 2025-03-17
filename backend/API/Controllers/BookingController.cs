using Core.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookingController : ControllerBase
    {
        private readonly BookingService _bookingService;
        public BookingController(BookingService bookingService)
        {
            _bookingService = bookingService;
        }

        [HttpGet]
        public async Task<IActionResult> GetUserBookings()
        {
            var userId = Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value!);
            return Ok(await _bookingService.GetUserBookings(userId));
        }

        [HttpPost("{programSessionId}")]
        public async Task<IActionResult> BookSession(Guid programSessionId)
        {
            var userId = Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value!);
            await _bookingService.AddBooking(userId, programSessionId);
            return Ok("Booking successful!");
        }

        [HttpDelete]
        public async Task<IActionResult> CancelBooking(Guid bookingId)
        {
            await _bookingService.CancelBooking(bookingId);
            return Ok("Booking canceled!");
        }
    }
}
