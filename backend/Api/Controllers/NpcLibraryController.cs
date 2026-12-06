using Microsoft.AspNetCore.Mvc;
using Service.NpcLibrary;
using Service.NpcLibrary.Models;

namespace Api.Controllers
{
    [Route("api/library/npc")]
    public class NpcLibraryController : CustomBaseController
    {
        private readonly INpcLibraryService _npcLibraryService;

        public NpcLibraryController(INpcLibraryService npcLibraryService)
        {
            _npcLibraryService = npcLibraryService;
        }

        [HttpPost]
        [Route("")]
        public async Task<IActionResult> CreateNpcLibraryEntryAsync([FromBody] NpcLibraryRequest request, CancellationToken cancellationToken)
        {
            await _npcLibraryService.CreateNpcLibraryEntryAsync(request, UserId, cancellationToken);

            return Created();
        }

        [HttpGet]
        [Route("")]
        public async Task<ActionResult<IEnumerable<NpcLibraryResponse>>> GetNpcLibraryEntriesAsync(CancellationToken cancellationToken)
        {
            return Ok(await _npcLibraryService.GetNpcLibraryEntriesAsync(UserId, cancellationToken));
        }

        [HttpPut]
        [Route("{npcId}")]
        public async Task<IActionResult> UpdateNpcLibraryEntryAsync(int npcId, [FromBody] NpcLibraryRequest request, CancellationToken cancellationToken)
        {
            await _npcLibraryService.UpdateNpcLibraryEntryAsync(npcId, request, UserId, cancellationToken);

            return NoContent();
        }

        [HttpDelete]
        [Route("{npcId}")]
        public async Task<IActionResult> DeleteNpcLibraryEntryAsync(int npcId, CancellationToken cancellationToken)
        {
            await _npcLibraryService.DeleteNpcLibraryEntryAsync(npcId, UserId, cancellationToken);

            return NoContent();
        }
    }
}
