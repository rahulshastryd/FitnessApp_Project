using Core.Entities;
using Core.Interfaces;
using Core.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [Route("api/program-sessions")]
    [ApiController]
    public class ProgramSessionsController : ControllerBase
    {
        private readonly ProgramSessionService _sessionService;
        //private readonly IBookingRepository _bookingRepository;
        public ProgramSessionsController(ProgramSessionService sessionService)
        {
            _sessionService = sessionService;
        }

        [HttpGet]
        [Authorize(Roles = "Admin,Trainer,User")]
        public async Task<IActionResult> GetAllSessions()
        {
            return Ok(await _sessionService.GetAllSessionsAsync());
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Trainer")]
        public async Task<IActionResult> AddSession(ProgramSession session)
        {
            await _sessionService.AddSessionAsync(session);
            return CreatedAtAction(nameof(GetAllSessions), new { session.Id }, session);
        }

        //Check logic
        [Authorize(Roles = "Admin,Trainer")]
        [HttpGet("{programSessionId}/bookings")]
        public async Task<IActionResult> GetSessionBookings(Guid programSessionId)
        {
            var bookings = await _sessionService.GetSessionByIdAsync(programSessionId);
            return Ok(bookings);
        }

        [Authorize(Roles = "Admin,Trainer")]
        [HttpPut("{programSessionId}/booking")]
        public async Task<IActionResult> UpdateSessionBooking(ProgramSession session)
        {
            ProgramSession programSession = new ProgramSession
            {
                Id = session.Id,
                Name = session.Name,
                Description = session.Description,
                StartTime = session.StartTime,
                EndTime = session.EndTime,
                TrainerId = session.TrainerId,
                Trainer = session.Trainer
            };
            var bookings = _sessionService.UpdateSessionByIdAsync(programSession);
            return Ok(bookings);
        }
    }
}
