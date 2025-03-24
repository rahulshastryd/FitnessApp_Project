using Core.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interfaces
{
    public interface ITrainerRepository
    {
        Task<IEnumerable<Trainer>> GetAllTrainersAsync();
        Task<Trainer?> GetTrainerByIdAsync(Guid id);
        Task AddTrainerAsync(Trainer trainer);
        Task UpdateTrainerAsync(Trainer trainer);
        Task DeleteTrainerAsync(Guid id);
    }
}
