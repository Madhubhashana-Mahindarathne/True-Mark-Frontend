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
          <Route path="/sender/dashboard" element={<div>Sender Dashboard</div>} />
          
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
          {/* Add other sender routes here */}
        </Route>

        <Route path="/sender/documents/prepare" element={<DocumentEditorPage />} />
        <Route path="/sender/documents/send" element={<SendInvitePage />} />

        {/* Signatory Routes */}
        <Route element={<SignatoryLayout />}>
          <Route path="/signatory/landing/:id" element={<div>Signatory Landing</div>} />
          <Route path="/signatory/otp" element={<div>OTP Verification</div>} />
          {/* Add other signatory routes here */}
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<div>Admin Dashboard</div>} />
          <Route path="/admin/registrations" element={<div>Admin Registrations</div>} />
          {/* Add other admin routes here */}
        </Route>

        {/* Default Redirect */}
        <Route path="*" element={<div>404 - Not Found</div>} />
      </Routes>
    </BrowserRouter>
  )
}
