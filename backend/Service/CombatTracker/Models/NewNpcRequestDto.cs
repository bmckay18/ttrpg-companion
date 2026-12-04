using System;
using System.Collections.Generic;
using System.Text;

namespace Service.CombatTracker.Models
{
    public class NewNpcRequestDto
    {
        public string Name { get; set; }
        public int Hp { get; set; }
        public int AmountToCreate { get; set; }
    }
}
