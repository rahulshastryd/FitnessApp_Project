using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Entities
{
    public class Booking
    {
        public Guid Id { get; set; }
        public Guid UserId { get; set; }
        public Guid ProgramSessionId { get; set; }
        public ProgramSession ProgramSession { get; set; } = null!;
        public DateTime BookingDate { get; set; } = DateTime.Now;
    }
}
