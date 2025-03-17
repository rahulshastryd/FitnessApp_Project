using Core.Entities;
using Core.Interfaces;
using Data.Persistance;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;
using static System.Collections.Specialized.BitVector32;

namespace Data.Repositories
{
    public class ProgramSessionRepository : IRepository<ProgramSession>
    {
        private readonly FitnessAppDbContext _context;
        public ProgramSessionRepository(FitnessAppDbContext context)
        {
            _context = context;
        }
        public async Task AddAsync(ProgramSession session)
        {
            await _context.ProgramSessions.AddAsync(session);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(ProgramSession session)
        {
            _context.ProgramSessions.Remove(session);
            await _context.SaveChangesAsync();
        }

        public async Task<IEnumerable<ProgramSession>> FindAsync(Expression<Func<ProgramSession, bool>> predicate)
        {
            return await _context.ProgramSessions.Include(p => p.Trainer).Where(predicate).ToListAsync();
        }

        public async Task<IEnumerable<ProgramSession>> GetAllAsync()
        {
            return await _context.ProgramSessions.Include(p => p.Trainer).ToListAsync();
        }

        public async Task<ProgramSession?> GetByIdAsync(Guid id)
        {
            return await _context.ProgramSessions.Include(p => p.Trainer).FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task UpdateAsync(ProgramSession session)
        {
            _context.ProgramSessions.Update(session);
            await _context.SaveChangesAsync();
        }
    }
}
