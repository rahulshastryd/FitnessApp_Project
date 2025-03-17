using Core.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Core.Interfaces;

namespace Core.Services
{
    public class BookingService
    {
        private readonly IBookingRepository _bookingRepository;

        //Need to check this logic(Best practices??)
        private readonly IRepository<ProgramSession> _programSessionRepository;
        public BookingService(IBookingRepository bookingRepository, IRepository<ProgramSession> programSessionRepository)
        {
            _bookingRepository = bookingRepository;
            _programSessionRepository = programSessionRepository;
        }
        public async Task<IEnumerable<Booking>> GetUserBookings(Guid userId) =>
            await _bookingRepository.GetUserBookings(userId);

        public async Task AddBooking(Guid userId, Guid programSessionId)
        {
            var existingBookings = await _bookingRepository.GetUserBookings(userId);
            if (existingBookings.Any(b => b.ProgramSessionId == programSessionId))
            {
                throw new InvalidOperationException("You have already booked this session.");
            }

            //Need to check this logic
            var session = await _programSessionRepository.GetByIdAsync(programSessionId);
            if (session == null) throw new KeyNotFoundException("Session not found.");
            var booking = new Booking
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                ProgramSessionId = programSessionId
            };

            await _bookingRepository.AddBooking(booking);
        }

        public async Task CancelBooking(Guid bookingId) =>
            await _bookingRepository.RemoveBooking(bookingId);
    }
}
