using System;
using System.ComponentModel.DataAnnotations;

namespace TrueMark.Core.Entities
{
    public class SenderProfile : BaseEntity
    {
        [Required]
        [StringLength(100)]
        public string ProfileName { get; set; }

        [Required]
        [StringLength(100)]
        public string SenderName { get; set; }

        [Required]
        [EmailAddress]
        public string SenderEmail { get; set; }

        public string ReplyToEmail { get; set; }
        public string OrganizationId { get; set; }
        
        public bool IsDefault { get; set; }
        public bool IsActive { get; set; } = true;

        // Settings
        public string CompletionNotificationEmail { get; set; }
        public string EmailSignature { get; set; }

        // Branding
        public string LogoUrl { get; set; }
        public string BrandColor { get; set; }
        public string CustomFooter { get; set; }

        // Preferences
        public bool EnableCompletionNotifications { get; set; } = true;
        public bool EnableReminderNotifications { get; set; } = true;
        public bool AllowTeamUsage { get; set; } = true;

        // Verification Status
        public VerificationStatus EmailVerified { get; set; } = VerificationStatus.Pending;
        public VerificationStatus DomainVerified { get; set; } = VerificationStatus.Pending;
        public VerificationStatus SpfConfigured { get; set; } = VerificationStatus.Pending;
        public VerificationStatus DkimConfigured { get; set; } = VerificationStatus.Pending;
    }

    public enum VerificationStatus
    {
        Pending,
        Verified,
        Failed
    }

    public abstract class BaseEntity
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }
        public string CreatedBy { get; set; }
        public string UpdatedBy { get; set; }
        public bool IsDeleted { get; set; } = false;
    }
}
