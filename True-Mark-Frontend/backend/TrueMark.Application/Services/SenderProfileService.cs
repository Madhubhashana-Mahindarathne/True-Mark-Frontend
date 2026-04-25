using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using TrueMark.Core.Entities;
using TrueMark.Core.Interfaces;

namespace TrueMark.Application.Services
{
    public interface ISenderProfileService
    {
        Task<IEnumerable<SenderProfile>> GetAllAsync(string organizationId);
        Task<SenderProfile> GetByIdAsync(Guid id);
        Task<SenderProfile> CreateAsync(SenderProfile profile);
        Task UpdateAsync(SenderProfile profile);
        Task DeleteAsync(Guid id);
        Task SetDefaultAsync(Guid id, string organizationId);
    }

    public class SenderProfileService : ISenderProfileService
    {
        private readonly IRepository<SenderProfile> _repository;

        public SenderProfileService(IRepository<SenderProfile> repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<SenderProfile>> GetAllAsync(string organizationId)
        {
            return await _repository.FindAsync(p => p.OrganizationId == organizationId && !p.IsDeleted);
        }

        public async Task<SenderProfile> GetByIdAsync(Guid id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task<SenderProfile> CreateAsync(SenderProfile profile)
        {
            if (profile.IsDefault)
            {
                await ClearDefaultProfileAsync(profile.OrganizationId);
            }

            return await _repository.AddAsync(profile);
        }

        public async Task UpdateAsync(SenderProfile profile)
        {
            if (profile.IsDefault)
            {
                await ClearDefaultProfileAsync(profile.OrganizationId);
            }

            profile.UpdatedAt = DateTime.UtcNow;
            await _repository.UpdateAsync(profile);
        }

        public async Task DeleteAsync(Guid id)
        {
            var profile = await _repository.GetByIdAsync(id);
            if (profile != null)
            {
                profile.IsDeleted = true;
                await _repository.UpdateAsync(profile);
            }
        }

        public async Task SetDefaultAsync(Guid id, string organizationId)
        {
            await ClearDefaultProfileAsync(organizationId);
            
            var profile = await _repository.GetByIdAsync(id);
            if (profile != null)
            {
                profile.IsDefault = true;
                await _repository.UpdateAsync(profile);
            }
        }

        private async Task ClearDefaultProfileAsync(string organizationId)
        {
            var currentDefault = await _repository.FirstOrDefaultAsync(p => p.OrganizationId == organizationId && p.IsDefault);
            if (currentDefault != null)
            {
                currentDefault.IsDefault = false;
                await _repository.UpdateAsync(currentDefault);
            }
        }
    }
}
