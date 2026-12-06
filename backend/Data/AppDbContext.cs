using Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
            
        }

        public DbSet<Campaign> Campaigns => Set<Campaign>();
        public DbSet<Npc> Npcs => Set<Npc>();
        public DbSet<User> Users => Set<User>();
        public DbSet<NpcTemplate> NpcTemplates => Set<NpcTemplate>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.ApplyConfigurationsFromAssembly(
                typeof(AppDbContext).Assembly);
        }
    }
}
