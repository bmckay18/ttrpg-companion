using System.ComponentModel.DataAnnotations;

namespace Service.NpcLibrary.Models
{
    public record NpcLibraryRequest(
        [Required]
        [MinLength(1)]
        string Name,

        [Range(1, int.MaxValue)]
        int Hp);
}
