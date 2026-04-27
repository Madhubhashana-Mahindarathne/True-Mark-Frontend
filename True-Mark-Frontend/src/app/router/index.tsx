import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthLayout } from '../../layouts/AuthLayout'
import { SenderLayout } from '../../layouts/SenderLayout'
import { SignatoryLayout } from '../../layouts/SignatoryLayout'
import { AdminLayout } from '../../layouts/AdminLayout'
import { SenderProfilePage } from '../../features/sender-profile/SenderProfilePage'
import { LandingPage } from '../../pages/marketing/LandingPage'
import { DocumentEditorPage } from '../../features/document-editor/DocumentEditorPage'
import { SendInvitePage } from '../../features/document-editor/SendInvitePage'
import { ContactsPage } from '../../features/sender-contacts/ContactsPage'
import { AdminDashboardPage } from '../../features/admin/AdminDashboardPage'
import { SignerSigningPage } from '../../features/signatory/SignerSigningPage'
import { OtpVerificationPage } from '../../features/signatory/OtpVerificationPage'
import { SenderDashboardPage } from '../../features/sender-dashboard/SenderDashboardPage'
import { OrgAdminLayout } from '../../layouts/OrgAdminLayout'
import { OrgAdminDashboardPage } from '../../features/org-admin/OrgAdminDashboardPage'
import { OrgAdminUsersPage } from '../../features/org-admin/OrgAdminUsersPage'
import { OrgAdminTeamsPage } from '../../features/org-admin/OrgAdminTeamsPage'
import { OrgAdminRolesPage } from '../../features/org-admin/OrgAdminRolesPage'
import { OrgAdminSettingsPage } from '../../features/org-admin/OrgAdminSettingsPage'
import { OrgAdminTemplatesPage } from '../../features/org-admin/OrgAdminTemplatesPage'
import { OrgAdminDocumentsPage } from '../../features/org-admin/OrgAdminDocumentsPage'
import { OrgAdminSecurityPage } from '../../features/org-admin/OrgAdminSecurityPage'
import { OrgAdminNotificationsPage } from '../../features/org-admin/OrgAdminNotificationsPage'
import { OrgAdminBillingPage } from '../../features/org-admin/OrgAdminBillingPage'
import { OrgAdminIntegrationsPage } from '../../features/org-admin/OrgAdminIntegrationsPage'
import { OrgAdminAuditPage } from '../../features/org-admin/OrgAdminAuditPage'

import { AdminOrganizationsPage } from '../../features/admin/AdminOrganizationsPage'
import { AdminUsersPage } from '../../features/admin/AdminUsersPage'
import { AdminDocumentsPage } from '../../features/admin/AdminDocumentsPage'
import { AdminTemplatesPage } from '../../features/admin/AdminTemplatesPage'
import { AdminWorkflowsPage } from '../../features/admin/AdminWorkflowsPage'
import { AdminAuditLogsPage } from '../../features/admin/AdminAuditLogsPage'
import { AdminBillingPage } from '../../features/admin/AdminBillingPage'
import { AdminSecurityPage } from '../../features/admin/AdminSecurityPage'
import { AdminNotificationsPage } from '../../features/admin/AdminNotificationsPage'
import { AdminReportsPage } from '../../features/admin/AdminReportsPage'
import { AdminSupportPage } from '../../features/admin/AdminSupportPage'
import { AdminSettingsPage } from '../../features/admin/AdminSettingsPage'

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Marketing Routes */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/auth/login" element={<div>Login Page</div>} />
          <Route path="/auth/register" element={<div>Register Page</div>} />
        </Route>

        {/* Sender Routes */}
        <Route element={<SenderLayout />}>
          <Route path="/sender/dashboard" element={<SenderDashboardPage />} />
          
          {/* Documents Nested Routes */}
          <Route path="/sender/documents" element={<div>All Documents</div>} />
          <Route path="/sender/documents/quick-access" element={<div>Quick Access</div>} />
          <Route path="/sender/documents/templates" element={<div>Personal Templates</div>} />
          <Route path="/sender/documents/archive" element={<div>Archive</div>} />
          <Route path="/sender/documents/trash" element={<div>Trash</div>} />
          <Route path="/sender/documents/team" element={<div>Team Documents</div>} />
          <Route path="/sender/documents/team-templates" element={<div>Team Templates</div>} />

          <Route path="/sender/contacts" element={<ContactsPage />} />
          <Route path="/sender/profiles" element={<SenderProfilePage />} />
          <Route path="/sender/reports" element={<div>Sender Reports</div>} />
          <Route path="/sender/settings" element={<div>Sender Settings</div>} />
        </Route>

        <Route path="/sender/documents/prepare" element={<DocumentEditorPage />} />
        <Route path="/sender/documents/send" element={<SendInvitePage />} />

        {/* Signatory Routes */}
        <Route path="/signatory/otp" element={<OtpVerificationPage />} />
        <Route element={<SignatoryLayout />}>
          <Route path="/signatory/landing/:id" element={<SignerSigningPage />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/organizations" element={<AdminOrganizationsPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/documents" element={<AdminDocumentsPage />} />
          <Route path="/admin/templates" element={<AdminTemplatesPage />} />
          <Route path="/admin/workflows" element={<AdminWorkflowsPage />} />
          <Route path="/admin/audit-logs" element={<AdminAuditLogsPage />} />
          <Route path="/admin/billing" element={<AdminBillingPage />} />
          <Route path="/admin/security" element={<AdminSecurityPage />} />
          <Route path="/admin/reports" element={<AdminReportsPage />} />
          <Route path="/admin/notifications" element={<AdminNotificationsPage />} />
          <Route path="/admin/support" element={<AdminSupportPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />
        </Route>

        {/* Organization Admin Routes */}
        <Route element={<OrgAdminLayout />}>
          <Route path="/org-admin/dashboard" element={<OrgAdminDashboardPage />} />
          <Route path="/org-admin/documents" element={<OrgAdminDocumentsPage />} />
          <Route path="/org-admin/templates" element={<OrgAdminTemplatesPage />} />
          <Route path="/org-admin/users" element={<OrgAdminUsersPage />} />
          <Route path="/org-admin/teams" element={<OrgAdminTeamsPage />} />
          <Route path="/org-admin/roles" element={<OrgAdminRolesPage />} />
          <Route path="/org-admin/security" element={<OrgAdminSecurityPage />} />
          <Route path="/org-admin/audit" element={<OrgAdminAuditPage />} />
          <Route path="/org-admin/settings" element={<OrgAdminSettingsPage />} />
          <Route path="/org-admin/integrations" element={<OrgAdminIntegrationsPage />} />
          <Route path="/org-admin/notifications" element={<OrgAdminNotificationsPage />} />
          <Route path="/org-admin/billing" element={<OrgAdminBillingPage />} />
        </Route>

        {/* Default Redirect */}
        <Route path="*" element={<div>404 - Not Found</div>} />
      </Routes>
    </BrowserRouter>
  )
}
