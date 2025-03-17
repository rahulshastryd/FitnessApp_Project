using Core.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interfaces
{
    public interface IProgramSessionRepository
    {
        Task<ProgramSession?> GetById(Guid sessionId);
        Task<IEnumerable<ProgramSession>> GetAll();
    }
}
