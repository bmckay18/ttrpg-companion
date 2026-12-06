using Service.NpcLibrary.Models;

namespace Service.NpcLibrary
{
    public interface INpcLibraryService
    {
        Task CreateNpcLibraryEntryAsync(NpcLibraryRequest request, Guid userId, CancellationToken cancellationToken);
        Task DeleteNpcLibraryEntryAsync(int npcId, Guid userId, CancellationToken cancellationToken);
        Task<IEnumerable<NpcLibraryResponse>> GetNpcLibraryEntriesAsync(Guid userId, CancellationToken cancellationToken);
        Task UpdateNpcLibraryEntryAsync(int npcId, NpcLibraryRequest request, Guid userId, CancellationToken cancellationToken);
    }
}