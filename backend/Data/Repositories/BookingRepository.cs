using Core.Entities;
using Core.Interfaces;
using Data.Persistance;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data.Repositories
{
    public class BookingRepository: IBookingRepository
    {
        private readonly FitnessAppDbContext _context;

        public BookingRepository(FitnessAppDbContext context)
        {
            _context = context;
        }
        public async Task<IEnumerable<Booking>> GetUserBookings(Guid userId)
        {
            return await _context.Bookings.Include(b => b.ProgramSession)
                                          .Where(b => b.UserId == userId)
                                          .ToListAsync();
        }

        public async Task AddBooking(Booking booking)
        {
            await _context.Bookings.AddAsync(booking);
            await _context.SaveChangesAsync();
        }
        public async Task RemoveBooking(Guid bookingId)
        {
            var booking = await _context.Bookings.FindAsync(bookingId);
            if (booking != null)
            {
                _context.Bookings.Remove(booking);
                await _context.SaveChangesAsync();
            }
        }

    }
}
