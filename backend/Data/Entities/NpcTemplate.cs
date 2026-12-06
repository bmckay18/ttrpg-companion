namespace Data.Entities
{
    /// <summary>
    /// Represents the Npc Library data. Named NpcTemplate to avoid naming conflicts.
    /// </summary>
    public class NpcTemplate
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int Hp { get; set; }
        public DateTime CreationDate { get; set; }
        public DateTime LastModifiedDate { get; set; }
        public Guid UserId { get; set; }
    }
}
