using Core.Entities;
using Core.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Services
{
    public class ProgramSessionService
    {
        private IRepository<ProgramSession> _sessionRepository;
        public ProgramSessionService(IRepository<ProgramSession> sessionRepository)
        {
            _sessionRepository = sessionRepository;
        }
        public async Task<IEnumerable<ProgramSession>> GetAllSessionsAsync() => await _sessionRepository.GetAllAsync();

        public async Task<ProgramSession?> GetSessionByIdAsync(Guid id) => await _sessionRepository.GetByIdAsync(id);

        public async Task AddSessionAsync(ProgramSession session) => await _sessionRepository.AddAsync(session);

        public async Task UpdateSessionByIdAsync(ProgramSession session) => await _sessionRepository.UpdateAsync(session);
    }
}
