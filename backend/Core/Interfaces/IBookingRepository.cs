using Core.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interfaces
{
    public interface IBookingRepository
    {
        Task<IEnumerable<Booking>> GetUserBookings(Guid userId);
        Task AddBooking(Booking booking);
        Task RemoveBooking(Guid bookingId);
    }
}
