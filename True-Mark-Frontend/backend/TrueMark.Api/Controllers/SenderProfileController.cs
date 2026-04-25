using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using TrueMark.Application.Services;
using TrueMark.Core.Entities;

namespace TrueMark.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SenderProfileController : ControllerBase
    {
        private readonly ISenderProfileService _service;

        public SenderProfileController(ISenderProfileService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<SenderProfile>>> GetAll([FromHeader(Name = "X-Organization-Id")] string orgId)
        {
            var profiles = await _service.GetAllAsync(orgId);
            return Ok(profiles);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<SenderProfile>> GetById(Guid id)
        {
            var profile = await _service.GetByIdAsync(id);
            if (profile == null) return NotFound();
            return Ok(profile);
        }

        [HttpPost]
        public async Task<ActionResult<SenderProfile>> Create(SenderProfile profile)
        {
            var created = await _service.CreateAsync(profile);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, SenderProfile profile)
        {
            if (id != profile.Id) return BadRequest();
            await _service.UpdateAsync(profile);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _service.DeleteAsync(id);
            return NoContent();
        }

        [HttpPost("{id}/set-default")]
        public async Task<IActionResult> SetDefault(Guid id, [FromHeader(Name = "X-Organization-Id")] string orgId)
        {
            await _service.SetDefaultAsync(id, orgId);
            return Ok();
        }
    }
}
