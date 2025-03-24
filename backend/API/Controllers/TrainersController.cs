using Core.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Models.DTOs;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TrainersController : ControllerBase
    {
        private readonly TrainerService _trainerService;

        public TrainersController(TrainerService trainerService)
        {
            _trainerService = trainerService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllTrainers()
        {
            var trainers = await _trainerService.GetAllTrainersAsync();
            return Ok(trainers);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetTrainerById(Guid id)
        {
            var trainer = await _trainerService.GetTrainerByIdAsync(id);
            if (trainer == null) return NotFound();
            return Ok(trainer);
        }

        [HttpPost]
        public async Task<IActionResult> AddTrainer([FromBody] TrainerDTO TrainerDTO)
        {
            await _trainerService.AddTrainerAsync(TrainerDTO);
            return CreatedAtAction(nameof(GetAllTrainers), new { });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTrainer(Guid id, [FromBody] TrainerDTO TrainerDTO)
        {
            await _trainerService.UpdateTrainerAsync(id, TrainerDTO);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTrainer(Guid id)
        {
            await _trainerService.DeleteTrainerAsync(id);
            return NoContent();
        }
    }
}
