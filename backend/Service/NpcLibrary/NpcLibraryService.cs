using Data;
using Data.Entities;
using Microsoft.EntityFrameworkCore;
using Service.NpcLibrary.Models;

namespace Service.NpcLibrary
{
    public class NpcLibraryService : INpcLibraryService
    {
        private readonly AppDbContext _dbContext;

        public NpcLibraryService(AppDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task CreateNpcLibraryEntryAsync(NpcLibraryRequest request, Guid userId, CancellationToken cancellationToken)
        {
            var newNpcTemplate = new NpcTemplate
            {
                Name = request.Name,
                Hp = request.Hp,
                CreationDate = DateTime.UtcNow,
                LastModifiedDate = DateTime.UtcNow,
                UserId = userId
            };

            _dbContext.NpcTemplates.Add(newNpcTemplate);

            await _dbContext.SaveChangesAsync(cancellationToken);
        }

        public async Task<IEnumerable<NpcLibraryResponse>> GetNpcLibraryEntriesAsync(Guid userId, CancellationToken cancellationToken)
        {
            return await _dbContext.NpcTemplates.Where(x => x.UserId == userId)
                .Select(x => new NpcLibraryResponse(x.Id, x.Name, x.Hp, x.CreationDate, x.LastModifiedDate))
                .ToListAsync(cancellationToken);
        }

        public async Task UpdateNpcLibraryEntryAsync(int npcId, NpcLibraryRequest request, Guid userId, CancellationToken cancellationToken)
        {
            var npc = await GetNpcForUserAsync(npcId, userId, cancellationToken);

            npc.Name = request.Name;
            npc.Hp = request.Hp;

            await _dbContext.SaveChangesAsync(cancellationToken);
        }

        public async Task DeleteNpcLibraryEntryAsync(int npcId, Guid userId, CancellationToken cancellationToken)
        {
            var npc = await GetNpcForUserAsync(npcId, userId, cancellationToken);

            _dbContext.NpcTemplates.Remove(npc);

            await _dbContext.SaveChangesAsync(cancellationToken);
        }

        private async Task<NpcTemplate> GetNpcForUserAsync(int npcId, Guid userId, CancellationToken cancellationToken)
        {
            var npc = await _dbContext.NpcTemplates.FirstOrDefaultAsync(x => x.Id == npcId && x.UserId == userId, cancellationToken);

            return npc is null
                ? throw new InvalidOperationException("NPC not found.")
                : npc;
        }
    }
}
