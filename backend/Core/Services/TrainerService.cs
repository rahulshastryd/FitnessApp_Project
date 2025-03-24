using Core.Entities;
using Core.Interfaces;
using Models.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Services
{
    public class TrainerService
    {
        private readonly ITrainerRepository _trainerRepository;
        public TrainerService(ITrainerRepository trainerRepository)
        {
            _trainerRepository = trainerRepository;
        }

        public async Task<IEnumerable<TrainerDTO>> GetAllTrainersAsync()
        {
            var trainers =  await _trainerRepository.GetAllTrainersAsync();
            return trainers.Select(t => new TrainerDTO
            {
                Name = t.Name,
                Speciality = t.Speciality,
                Experience = t.Experience,
                Email = t.Email,
                Phone = t.Phone,
                ImageUrl = t.ImageUrl
            });
        }
        public async Task<TrainerDTO?> GetTrainerByIdAsync(Guid id)
        {
            var trainer = await _trainerRepository.GetTrainerByIdAsync(id);
            if (trainer == null) return null;

            return new TrainerDTO
            {
                Name = trainer.Name,
                Speciality = trainer.Speciality,
                Experience = trainer.Experience,
                Email = trainer.Email,
                Phone = trainer.Phone,
                ImageUrl = trainer.ImageUrl
            };
        }

        public async Task AddTrainerAsync(TrainerDTO trainerDto)
        {
            var trainer = new Trainer
            {
                Id = Guid.NewGuid(),
                Name = trainerDto.Name,
                Speciality = trainerDto.Speciality,
                Experience = trainerDto.Experience,
                Email = trainerDto.Email,
                Phone = trainerDto.Phone,
                ImageUrl = trainerDto.ImageUrl
            };
            await _trainerRepository.AddTrainerAsync(trainer);
        }

        public async Task UpdateTrainerAsync(Guid id,TrainerDTO trainerDto)
        {
            var trainer = await _trainerRepository.GetTrainerByIdAsync(id);
            if (trainer == null) return;


            trainer.Name = trainerDto.Name;
            trainer.Speciality = trainerDto.Speciality;
            trainer.Experience = trainerDto.Experience;
            trainer.Email = trainerDto.Email;
            trainer.Phone = trainerDto.Phone;
            trainer.ImageUrl = trainerDto.ImageUrl;
            
            await _trainerRepository.UpdateTrainerAsync(trainer);
        }

        public async Task DeleteTrainerAsync(Guid id)
        {
            await _trainerRepository.DeleteTrainerAsync(id);
        }
    }
}
